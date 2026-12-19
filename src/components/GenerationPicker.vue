<template>
  <fieldset class="picker">
    <legend>Generación</legend>
    <div class="chips">
      <label
        v-for="generation in generations"
        :key="generation.id"
        class="chip"
        :title="generation.region ? `Región de ${generation.region}` : 'Las nueve generaciones'"
      >
        <input
          type="radio"
          name="generation"
          :value="generation.id"
          :checked="generation.id === modelValue"
          @change="$emit('update:modelValue', generation.id)"
        />
        <span>{{ generation.label }}</span>
      </label>
    </div>
  </fieldset>
</template>

<script>
import { GENERATIONS } from "@/helpers/getPokemonOptions";

export default {
  emits: ["update:modelValue"],
  props: {
    modelValue: {
      type: String,
      required: true,
    },
  },
  data() {
    return { generations: GENERATIONS };
  },
};
</script>

<style scoped>
.picker {
  margin: 0;
  padding: 0;
  border: none;
}

legend {
  margin-bottom: 0.5rem;
  font-size: 0.9rem;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.85);
}

.chips {
  display: flex;
  flex-wrap: wrap;
  gap: 0.375rem;
}

.chip input {
  position: absolute;
  opacity: 0;
  pointer-events: none;
}

.chip span {
  display: inline-block;
  min-width: 2.4rem;
  padding: 0.3rem 0.6rem;
  border-radius: 8px;
  background: var(--shell-dark);
  color: rgba(255, 255, 255, 0.85);
  font-family: var(--font-display);
  font-size: 0.8rem;
  text-align: center;
  cursor: pointer;
  transition: background-color 0.15s ease, color 0.15s ease;
}

.chip span:hover {
  background: #a3182f;
}

.chip input:checked + span {
  background: var(--signal);
  color: var(--ink);
}

.chip input:focus-visible + span {
  outline: 3px solid var(--signal);
  outline-offset: 2px;
}
</style>
