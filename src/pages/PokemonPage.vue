<template>
  <GameConsole
    title="¿Quién es ese Pokémon?"
    :wins="hits"
    :rounds="rounds"
    :streak="streak"
    :bestStreak="bestStreak"
    :status="status"
  >
    <template #screen>
      <PokemonImage
        :pokemon="pokemon"
        :showPokemon="showPokemon"
        :loading="loading"
        :error="error"
        @retry="newGame"
      />
    </template>

    <GenerationPicker
      :modelValue="generation"
      @update:modelValue="changeGeneration"
    />

    <PokemonOptions
      v-if="pokemonArr.length"
      :pokemons="pokemonArr"
      :answerId="pokemon?.id"
      :selectedId="selectedId"
      @selectionPokemon="selectionPokemon"
    />
    <div v-else class="options-placeholder" aria-hidden="true">
      <span v-for="n in 4" :key="n"></span>
    </div>

    <GameResult
      :status="status"
      :text="won ? `Es ${pokemon?.name}.` : `Era ${pokemon?.name}.`"
      hint="Elegí una opción o usá las teclas 1 a 4."
      nextLabel="Siguiente Pokémon"
      @next="newGame"
    />
  </GameConsole>
</template>

<script>
import GameConsole from "@/components/GameConsole.vue";
import GameResult from "@/components/GameResult.vue";
import PokemonImage from "@/components/PokemonImage.vue";
import PokemonOptions from "@/components/PokemonOptions.vue";
import GenerationPicker from "@/components/GenerationPicker.vue";
import getPokemonOptions from "@/helpers/getPokemonOptions";

const STORAGE_KEY = "pokemon-game:v1";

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
    PokemonImage,
    PokemonOptions,
    GenerationPicker,
  },
  data() {
    const saved = loadSaved();
    return {
      pokemonArr: [],
      pokemon: null,
      selectedId: null,
      showPokemon: false,
      showAnswer: false,
      loading: false,
      error: false,
      requestId: 0,
      generation: saved.generation || "all",
      hits: 0,
      rounds: 0,
      streak: 0,
      bestStreak: saved.bestStreak || 0,
    };
  },
  computed: {
    won() {
      return this.selectedId === this.pokemon?.id;
    },
    status() {
      if (!this.showAnswer) return null;
      return this.won ? "win" : "lose";
    },
  },
  methods: {
    async getPokemonsForOptions() {
      const requestId = ++this.requestId;
      this.loading = true;
      this.error = false;

      try {
        const options = await getPokemonOptions(this.generation);
        if (requestId !== this.requestId) return;

        this.pokemonArr = options;
        this.pokemon = options[Math.floor(Math.random() * options.length)];
      } catch {
        if (requestId === this.requestId) this.error = true;
      } finally {
        if (requestId === this.requestId) this.loading = false;
      }
    },
    selectionPokemon(pokemonId) {
      if (this.showAnswer || !this.pokemon) return;

      this.selectedId = pokemonId;
      this.showPokemon = true;
      this.showAnswer = true;
      this.rounds++;

      if (this.won) {
        this.hits++;
        this.streak++;
        this.bestStreak = Math.max(this.bestStreak, this.streak);
      } else {
        this.streak = 0;
      }

      this.save();
    },
    newGame() {
      this.pokemonArr = [];
      this.pokemon = null;
      this.selectedId = null;
      this.showPokemon = false;
      this.showAnswer = false;
      this.getPokemonsForOptions();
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
    onKeydown(event) {
      if (event.target.closest?.("input, textarea")) return;

      const index = Number(event.key) - 1;
      if (!this.showAnswer && index >= 0 && index < this.pokemonArr.length) {
        this.selectionPokemon(this.pokemonArr[index].id);
      }
    },
  },
  mounted() {
    this.getPokemonsForOptions();
  },
  // La página vive dentro de <KeepAlive>: solo escucha el teclado si está visible
  activated() {
    window.addEventListener("keydown", this.onKeydown);
  },
  deactivated() {
    window.removeEventListener("keydown", this.onKeydown);
  },
};
</script>

<style scoped>
.options-placeholder {
  display: grid;
  gap: 0.75rem;
}

.options-placeholder span {
  height: 3.35rem;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.18);
  animation: fadeIn 0.8s ease-in-out infinite alternate;
}
</style>
