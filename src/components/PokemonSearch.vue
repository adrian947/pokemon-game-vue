<template>
  <div class="search">
    <label for="pokemon-search">¿Qué Pokémon es?</label>
    <input
      id="pokemon-search"
      ref="input"
      v-model="text"
      type="text"
      role="combobox"
      placeholder="Escribí un nombre"
      autocomplete="off"
      autocapitalize="off"
      spellcheck="false"
      aria-autocomplete="list"
      aria-controls="pokemon-search-list"
      :aria-expanded="open"
      :aria-activedescendant="open ? `pokemon-search-${results[active].id}` : null"
      :disabled="disabled"
      @input="onInput"
      @focus="visible = true"
      @blur="visible = false"
      @keydown.down.prevent="move(1)"
      @keydown.up.prevent="move(-1)"
      @keydown.enter.prevent="choose(results[active])"
      @keydown.esc="visible = false"
    />

    <ul v-show="open" id="pokemon-search-list" role="listbox" aria-label="Pokémon">
      <li
        v-for="(pokemon, index) in results"
        :id="`pokemon-search-${pokemon.id}`"
        :key="pokemon.id"
        role="option"
        :aria-selected="index === active"
        :class="{ active: index === active }"
        @mouseenter="active = index"
        @mousedown.prevent
        @click="choose(pokemon)"
      >
        {{ pokemon.name }}
      </li>
    </ul>

    <p v-if="visible && text.trim() && !results.length" class="empty" role="status">
      Ningún Pokémon disponible con ese nombre.
    </p>
  </div>
</template>

<script>
import { searchPokemon } from "@/helpers/pokedle";

export default {
  emits: ["choose"],
  props: {
    pokemons: { type: Array, required: true },
    disabled: { type: Boolean, default: false },
  },
  data() {
    return { text: "", active: 0, visible: false };
  },
  computed: {
    results() {
      return searchPokemon(this.pokemons, this.text);
    },
    open() {
      return this.visible && this.results.length > 0;
    },
  },
  methods: {
    onInput() {
      this.active = 0;
      this.visible = true;
    },
    move(step) {
      if (!this.results.length) return;
      this.visible = true;
      this.active =
        (this.active + step + this.results.length) % this.results.length;
    },
    choose(pokemon) {
      if (!this.open || !pokemon) return;
      this.$emit("choose", pokemon.id);
    },
    // Los usa la página cuando el intento ya quedó registrado
    clear() {
      this.text = "";
      this.active = 0;
    },
    focus() {
      this.$refs.input.focus();
    },
  },
};
</script>

<style scoped>
.search {
  position: relative;
}

label {
  display: block;
  margin-bottom: 0.5rem;
  font-size: 0.9rem;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.85);
}

input {
  width: 100%;
  box-sizing: border-box;
  padding: 0.85rem 1rem;
  border: none;
  border-radius: 12px;
  background: var(--white);
  color: var(--ink);
  font: inherit;
  font-size: 1.05rem;
  box-shadow: 0 4px 0 var(--shell-dark);
}

input:disabled {
  opacity: 0.6;
}

input:focus-visible {
  outline: 3px solid var(--signal);
  outline-offset: 2px;
}

ul {
  position: absolute;
  z-index: 2;
  top: calc(100% + 0.6rem);
  left: 0;
  right: 0;
  margin: 0;
  padding: 0.35rem;
  list-style: none;
  border-radius: 12px;
  background: var(--white);
  color: var(--ink);
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.4);
}

li {
  padding: 0.55rem 0.75rem;
  border-radius: 8px;
  cursor: pointer;
}

li.active {
  background: var(--signal);
}

.empty {
  margin: 0.75rem 0 0;
  font-size: 0.9rem;
}
</style>
