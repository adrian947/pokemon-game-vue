<template>
  <div class="screen" :class="{ revealed: showPokemon && imageReady }">
    <div v-if="error" class="screen-message">
      <p>No pudimos conectar con la PokéAPI.</p>
      <button type="button" class="retry" @click="$emit('retry')">
        Reintentar
      </button>
    </div>

    <template v-else>
      <div v-if="loading || !imageReady" class="loader" aria-label="Cargando">
        <span class="ball"></span>
      </div>

      <div
        v-if="pokemon"
        v-show="!loading && imageReady"
        class="stage"
        :key="pokemon.id"
      >
        <img
          class="silhouette"
          :src="pokemon.image"
          alt="Silueta del Pokémon a adivinar"
          draggable="false"
          @load="imageReady = true"
          @error="imageReady = true"
        />
        <img
          v-if="showPokemon"
          class="color"
          :src="pokemon.image"
          :alt="pokemon.name"
          draggable="false"
        />
        <span v-if="showPokemon" class="scanline" aria-hidden="true"></span>
      </div>

      <div v-if="pokemon && showPokemon" class="dex-entry">
        <span class="dex-number">#{{ String(pokemon.id).padStart(4, "0") }}</span>
        <ul class="types">
          <li v-for="type in pokemon.types" :key="type" :class="`type-${type}`">
            {{ typeNames[type] || type }}
          </li>
        </ul>
      </div>
    </template>
  </div>
</template>

<script>
import { TYPE_NAMES } from "@/helpers/getPokemonOptions";

export default {
  emits: ["retry"],
  props: {
    pokemon: {
      type: Object,
      default: null,
    },
    showPokemon: {
      type: Boolean,
      default: false,
    },
    loading: {
      type: Boolean,
      default: false,
    },
    error: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      imageReady: false,
      typeNames: TYPE_NAMES,
    };
  },
  watch: {
    "pokemon.id"() {
      this.imageReady = false;
    },
  },
};
</script>

<style scoped>
.screen {
  position: relative;
  aspect-ratio: 1 / 1;
  width: 100%;
  border-radius: 14px;
  overflow: hidden;
  background:
    radial-gradient(circle at 50% 45%, #e6f5f1 0%, var(--screen) 55%, var(--screen-dark) 100%);
  box-shadow:
    inset 0 0 0 3px rgba(26, 27, 46, 0.35),
    inset 0 10px 30px rgba(26, 27, 46, 0.25);
}

/* Líneas de pantalla LCD */
.screen::after {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: repeating-linear-gradient(
    to bottom,
    rgba(26, 27, 46, 0.05) 0 2px,
    transparent 2px 4px
  );
}

.stage {
  position: absolute;
  inset: 8%;
}

.stage img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: contain;
  user-select: none;
  -webkit-user-drag: none;
}

.silhouette {
  filter: brightness(0) drop-shadow(0 6px 0 rgba(26, 27, 46, 0.15));
  opacity: 0.88;
}

/* Revelado: el color barre la silueta de abajo hacia arriba */
.color {
  clip-path: inset(100% 0 0 0);
  animation: reveal 0.9s cubic-bezier(0.65, 0, 0.35, 1) forwards;
  filter: drop-shadow(0 10px 14px rgba(26, 27, 46, 0.25));
}

.scanline {
  position: absolute;
  left: -10%;
  right: -10%;
  height: 4px;
  bottom: 0;
  background: var(--white);
  box-shadow: 0 0 18px 6px rgba(255, 255, 255, 0.8);
  opacity: 0;
  animation: scan 0.9s cubic-bezier(0.65, 0, 0.35, 1) forwards;
}

@keyframes reveal {
  to { clip-path: inset(0 0 0 0); }
}

@keyframes scan {
  0% { bottom: 0; opacity: 1; }
  90% { opacity: 1; }
  100% { bottom: 100%; opacity: 0; }
}

.dex-entry {
  position: absolute;
  left: 0.75rem;
  right: 0.75rem;
  bottom: 0.75rem;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  animation: fadeIn 0.4s 0.7s both;
}

.dex-number {
  font-family: var(--font-display);
  font-size: 0.95rem;
  color: var(--ink);
  opacity: 0.7;
}

.types {
  display: flex;
  gap: 0.375rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.types li {
  padding: 0.2rem 0.65rem;
  border-radius: 999px;
  font-size: 0.8rem;
  font-weight: 700;
  color: var(--white);
  background: var(--type, var(--ink-soft));
  text-shadow: 0 1px 1px rgba(0, 0, 0, 0.35);
}

.loader {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
}

.ball {
  width: 56px;
  height: 56px;
  border-radius: 50%;
  border: 4px solid var(--ink);
  background: linear-gradient(to bottom, var(--shell) 0 46%, var(--ink) 46% 54%, var(--white) 54%);
  position: relative;
  animation: spin 0.9s linear infinite;
}

.ball::after {
  content: "";
  position: absolute;
  inset: 50% auto auto 50%;
  width: 14px;
  height: 14px;
  transform: translate(-50%, -50%);
  border-radius: 50%;
  background: var(--white);
  border: 3px solid var(--ink);
}

.screen-message {
  position: absolute;
  inset: 0;
  display: grid;
  place-content: center;
  gap: 1rem;
  padding: 1.5rem;
  text-align: center;
  color: var(--ink);
  font-weight: 500;
}

.screen-message p {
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
</style>
