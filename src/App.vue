<template>
  <nav class="cartridges" aria-label="Elegir juego">
    <button
      v-for="{ id, label } in games"
      :key="id"
      type="button"
      :aria-pressed="id === game"
      @click="selectGame(id)"
    >
      {{ label }}
    </button>
  </nav>

  <KeepAlive>
    <component :is="currentPage" />
  </KeepAlive>
</template>

<script>
import PokemonPage from "./pages/PokemonPage.vue";
import PokedlePage from "./pages/PokedlePage.vue";

const STORAGE_KEY = "pokemon-game:selected";
const GAMES = [
  { id: "silhouette", label: "Silueta", page: "PokemonPage" },
  { id: "pokedle", label: "Pokédle", page: "PokedlePage" },
];

export default {
  name: "App",
  components: {
    PokemonPage,
    PokedlePage,
  },
  data() {
    const saved = localStorage.getItem(STORAGE_KEY);
    return {
      games: GAMES,
      game: GAMES.some(({ id }) => id === saved) ? saved : GAMES[0].id,
    };
  },
  computed: {
    currentPage() {
      return GAMES.find(({ id }) => id === this.game).page;
    },
  },
  methods: {
    selectGame(id) {
      this.game = id;
      localStorage.setItem(STORAGE_KEY, id);
    },
  },
};
</script>

<style>
#app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 2rem 1rem 3rem;
}

.cartridges {
  display: flex;
  gap: 0.5rem;
  width: 100%;
  max-width: 920px;
  margin-bottom: 1.5rem;
}

.cartridges button {
  padding: 0.6rem 1.1rem;
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 10px 10px 4px 4px;
  background: rgba(255, 255, 255, 0.06);
  color: var(--white);
  font-family: var(--font-display);
  font-size: 0.9rem;
  cursor: pointer;
}

.cartridges button[aria-pressed="true"] {
  background: var(--signal);
  color: var(--ink);
}
</style>
