<template>
  <div class="board">
    <div v-if="error" class="board-message">
      <p>No pudimos conectar con la PokéAPI.</p>
      <button type="button" class="retry" @click="$emit('retry')">
        Reintentar
      </button>
    </div>

    <p v-else-if="loading" class="board-message">Eligiendo un Pokémon…</p>

    <table v-else>
      <caption class="sr-only">Intentos y pistas</caption>
      <thead>
        <tr>
          <th v-for="column in columns" :key="column" scope="col">{{ column }}</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="{ pokemon, clues } in guesses" :key="pokemon.id">
          <th scope="row" class="guess" :title="pokemon.name">
            <img :src="pokemon.image" alt="" />
            <span>{{ pokemon.name }}</span>
          </th>
          <td v-for="clue in clues" :key="clue.key">
            <span class="tile" :class="clue.state">
              <span>{{ clue.value }}</span>
              <span class="mark" aria-hidden="true">{{ marks[clue.state] }}</span>
              <span class="sr-only">{{ descriptions[clue.state] }}</span>
            </span>
          </td>
        </tr>
        <tr v-for="n in maxGuesses - guesses.length" :key="`empty-${n}`" aria-hidden="true">
          <td v-for="column in columns" :key="column">
            <span class="tile empty"></span>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script>
export default {
  emits: ["retry"],
  props: {
    guesses: { type: Array, required: true },
    maxGuesses: { type: Number, required: true },
    loading: { type: Boolean, default: false },
    error: { type: Boolean, default: false },
  },
  data() {
    return {
      columns: ["Pokémon", "Tipo 1", "Tipo 2", "Gen.", "Altura", "Peso"],
      marks: { hit: "✓", near: "⇄", miss: "✕", higher: "▲", lower: "▼" },
      descriptions: {
        hit: "correcto",
        near: "está en la otra posición",
        miss: "incorrecto",
        higher: "el secreto tiene más",
        lower: "el secreto tiene menos",
      },
    };
  },
};
</script>

<style scoped>
.board {
  display: grid;
  min-height: 27rem;
  padding: 0.5rem;
  border-radius: 14px;
  background: radial-gradient(circle at 50% 45%, #e6f5f1 0%, var(--screen) 55%, var(--screen-dark) 100%);
  box-shadow:
    inset 0 0 0 3px rgba(26, 27, 46, 0.35),
    inset 0 10px 30px rgba(26, 27, 46, 0.25);
  color: var(--ink);
}

table {
  width: 100%;
  table-layout: fixed;
  border-collapse: separate;
  border-spacing: 3px;
}

thead th {
  height: 1.5rem;
  font-size: 0.68rem;
  font-weight: 700;
}

tbody th,
td {
  height: 3.9rem;
  padding: 0;
}

.guess {
  font-size: 0.62rem;
  font-weight: 700;
  text-align: center;
}

.guess img {
  display: block;
  width: 2.6rem;
  height: 2.6rem;
  margin: 0 auto;
  object-fit: contain;
}

.guess span {
  display: block;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.tile {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.15rem;
  height: 100%;
  border-radius: 8px;
  font-size: 0.72rem;
  font-weight: 700;
  text-align: center;
  animation: pop 0.35s ease-out;
}

.mark {
  font-size: 0.85rem;
  line-height: 1;
}

.hit {
  background: var(--good);
}

.near {
  background: var(--signal);
}

.miss,
.higher,
.lower {
  background: var(--ink);
  color: var(--white);
}

.empty {
  background: rgba(26, 27, 46, 0.1);
  animation: none;
}

.board-message {
  display: grid;
  place-content: center;
  gap: 1rem;
  margin: 0;
  text-align: center;
  font-weight: 500;
}

.board-message p {
  margin: 0;
}

.retry {
  justify-self: center;
  padding: 0.6rem 1.25rem;
  border: none;
  border-radius: 10px;
  background: var(--ink);
  color: var(--white);
  font-weight: 700;
  cursor: pointer;
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

@media (max-width: 420px) {
  .board {
    padding: 0.25rem;
  }

  table {
    border-spacing: 2px;
  }

  thead th,
  .guess {
    font-size: 0.55rem;
  }

  .tile {
    font-size: 0.56rem;
  }
}
</style>
