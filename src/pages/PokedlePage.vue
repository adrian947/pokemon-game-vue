<template>
  <GameConsole
    title="Pokédle"
    winsLabel="Ganadas"
    :wins="wins"
    :rounds="rounds"
    :streak="streak"
    :bestStreak="bestStreak"
    :status="status"
  >
    <template #screen>
      <PokedleBoard
        :guesses="guesses"
        :maxGuesses="maxGuesses"
        :loading="loading"
        :error="error"
        @retry="newGame"
      />
    </template>

    <GenerationPicker
      :modelValue="generation"
      @update:modelValue="changeGeneration"
    />

    <PokemonImage v-if="status" class="reveal" :pokemon="secret" showPokemon />
    <template v-else>
      <PokemonSearch
        ref="search"
        :pokemons="available"
        :disabled="loading || error"
        @choose="guess"
      />
      <p v-if="guessError" class="guess-error" role="alert">
        No pudimos cargar ese Pokémon. El intento no cuenta, probá de nuevo.
      </p>
      <ul class="legend">
        <li><b class="hit">✓</b> Correcto</li>
        <li><b class="near">⇄</b> Tipo en la otra posición</li>
        <li><b>▲</b> El secreto tiene más</li>
        <li><b>▼</b> El secreto tiene menos</li>
      </ul>
    </template>

    <GameResult
      :status="status"
      :text="resultText"
      :hint="`Te quedan ${maxGuesses - guesses.length} de ${maxGuesses} intentos.`"
      nextLabel="Otra partida"
      @next="playAgain"
    />
  </GameConsole>
</template>

<script>
import GameConsole from "@/components/GameConsole.vue";
import GameResult from "@/components/GameResult.vue";
import GenerationPicker from "@/components/GenerationPicker.vue";
import PokedleBoard from "@/components/PokedleBoard.vue";
import PokemonImage from "@/components/PokemonImage.vue";
import PokemonSearch from "@/components/PokemonSearch.vue";
import {
  MAX_GUESSES,
  compareGuess,
  getPokedex,
  getPokemon,
  inGeneration,
} from "@/helpers/pokedle";

const STORAGE_KEY = "pokemon-game:pokedle:v1";

function loadSaved() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
  } catch {
    return {};
  }
}

export default {
  components: {
    GameConsole,
    GameResult,
    GenerationPicker,
    PokedleBoard,
    PokemonImage,
    PokemonSearch,
  },
  data() {
    const saved = loadSaved();
    return {
      maxGuesses: MAX_GUESSES,
      pool: [],
      secret: null,
      guesses: [],
      status: null,
      loading: false,
      guessing: false,
      error: false,
      guessError: false,
      requestId: 0,
      generation: saved.generation || "all",
      wins: 0,
      rounds: 0,
      streak: 0,
      bestStreak: saved.bestStreak || 0,
    };
  },
  computed: {
    available() {
      const used = new Set(this.guesses.map(({ pokemon }) => pokemon.id));
      return this.pool.filter(({ id }) => !used.has(id));
    },
    resultText() {
      if (!this.status) return "";
      if (this.status === "lose") return `Era ${this.secret.name}.`;
      const count = this.guesses.length;
      return `Es ${this.secret.name}. Lo sacaste en ${count} ${count === 1 ? "intento" : "intentos"}.`;
    },
  },
  methods: {
    async newGame() {
      const requestId = ++this.requestId;
      this.secret = null;
      this.guesses = [];
      this.status = null;
      this.guessing = false;
      this.guessError = false;
      this.error = false;
      this.loading = true;
      this.$refs.search?.clear();

      try {
        const pokedex = await getPokedex();
        if (requestId !== this.requestId) return;

        const pool = pokedex.filter(({ id }) => inGeneration(id, this.generation));
        const { id } = pool[Math.floor(Math.random() * pool.length)];
        const secret = await getPokemon(id);
        if (requestId !== this.requestId) return;

        this.pool = pool;
        this.secret = secret;
      } catch {
        if (requestId === this.requestId) this.error = true;
      } finally {
        if (requestId === this.requestId) this.loading = false;
      }
    },
    async playAgain() {
      await this.newGame();
      await this.$nextTick();
      this.$refs.search?.focus();
    },
    async guess(id) {
      if (this.guessing || this.status || !this.secret) return;

      const requestId = this.requestId;
      this.guessing = true;
      this.guessError = false;

      try {
        const pokemon = await getPokemon(id);
        if (requestId !== this.requestId) return;

        this.guesses.push({ pokemon, clues: compareGuess(pokemon, this.secret) });
        this.$refs.search?.clear();

        if (id === this.secret.id) this.finish("win");
        else if (this.guesses.length === MAX_GUESSES) this.finish("lose");
      } catch {
        if (requestId === this.requestId) this.guessError = true;
      } finally {
        if (requestId === this.requestId) this.guessing = false;
      }
    },
    finish(status) {
      this.status = status;
      this.rounds++;

      if (status === "win") {
        this.wins++;
        this.streak++;
        this.bestStreak = Math.max(this.bestStreak, this.streak);
      } else {
        this.streak = 0;
      }
      this.save();
    },
    changeGeneration(generation) {
      this.generation = generation;
      this.save();
      this.newGame();
    },
    save() {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          generation: this.generation,
          bestStreak: this.bestStreak,
        })
      );
    },
  },
  mounted() {
    this.newGame();
  },
};
</script>

<style scoped>
.reveal {
  max-width: 18rem;
  margin: 0 auto;
}

.guess-error {
  margin: 0;
  font-size: 0.9rem;
  font-weight: 700;
}

.legend {
  display: grid;
  gap: 0.4rem;
  margin: 0;
  padding: 0;
  list-style: none;
  font-size: 0.85rem;
}

.legend b {
  display: inline-grid;
  place-items: center;
  width: 1.5rem;
  height: 1.5rem;
  margin-right: 0.4rem;
  border-radius: 6px;
  background: var(--ink);
  color: var(--white);
}

.legend .hit {
  background: var(--good);
  color: var(--ink);
}

.legend .near {
  background: var(--signal);
  color: var(--ink);
}
</style>
