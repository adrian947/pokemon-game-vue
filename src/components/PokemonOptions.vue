<template>
  <ol class="options">
    <li v-for="(pokemon, index) in pokemons" :key="pokemon.id">
      <button
        type="button"
        class="option"
        :class="stateFor(pokemon)"
        :disabled="answered"
        @click="$emit('selectionPokemon', pokemon.id)"
      >
        <kbd>{{ index + 1 }}</kbd>
        <span class="name">{{ pokemon.name }}</span>
      </button>
    </li>
  </ol>
</template>

<script>
export default {
  emits: ["selectionPokemon"],
  props: {
    pokemons: {
      type: Array,
      required: true,
    },
    answerId: {
      type: Number,
      default: null,
    },
    selectedId: {
      type: Number,
      default: null,
    },
  },
  computed: {
    answered() {
      return this.selectedId !== null;
    },
  },
  methods: {
    stateFor({ id }) {
      if (!this.answered) return null;
      if (id === this.answerId) return "is-correct";
      if (id === this.selectedId) return "is-wrong";
      return "is-dimmed";
    },
  },
};
</script>

<style scoped>
.options {
  display: grid;
  gap: 0.75rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.option {
  display: flex;
  align-items: center;
  gap: 0.875rem;
  width: 100%;
  padding: 0.85rem 1rem;
  border: none;
  border-radius: 12px;
  background: var(--white);
  color: var(--ink);
  font-size: 1.05rem;
  font-weight: 500;
  text-align: left;
  cursor: pointer;
  box-shadow: 0 4px 0 var(--shell-dark);
  transition: transform 0.12s ease, box-shadow 0.12s ease, background-color 0.2s ease, opacity 0.2s ease;
}

.option:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 6px 0 var(--shell-dark);
}

.option:active:not(:disabled) {
  transform: translateY(3px);
  box-shadow: 0 1px 0 var(--shell-dark);
}

.option:disabled {
  cursor: default;
}

kbd {
  display: grid;
  place-items: center;
  flex: none;
  width: 1.9rem;
  height: 1.9rem;
  border-radius: 8px;
  background: var(--ink);
  color: var(--white);
  font-family: var(--font-display);
  font-size: 0.85rem;
}

.name {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.is-correct {
  background: var(--good);
  color: var(--white);
  box-shadow: 0 4px 0 #1a7a4b;
  animation: pop 0.35s ease-out;
}

.is-correct kbd {
  background: var(--white);
  color: var(--good);
}

.is-wrong {
  background: var(--ink);
  color: var(--white);
  box-shadow: 0 4px 0 #000;
  animation: shake 0.4s ease-in-out;
}

.is-wrong kbd {
  background: var(--bad);
}

.is-dimmed {
  opacity: 0.45;
}
</style>
