<template>
  <div class="result" aria-live="polite">
    <template v-if="status">
      <p class="message" :class="status">
        <strong>{{ status === "win" ? "¡Correcto!" : "¡Casi!" }}</strong>
        {{ text }}
      </p>
      <button ref="next" type="button" class="next" @click="$emit('next')">
        {{ nextLabel }}
      </button>
    </template>
    <p v-else class="hint">{{ hint }}</p>
  </div>
</template>

<script>
export default {
  emits: ["next"],
  props: {
    status: { type: String, default: null },
    text: { type: String, default: "" },
    hint: { type: String, default: "" },
    nextLabel: { type: String, required: true },
  },
  watch: {
    status(status) {
      if (status) this.$nextTick(() => this.$refs.next?.focus());
    },
  },
};
</script>

<style scoped>
.result {
  margin-top: auto;
  min-height: 6.5rem;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  gap: 0.75rem;
}

.hint {
  margin: 0;
  color: rgba(255, 255, 255, 0.85);
  font-size: 0.95rem;
}

.message {
  margin: 0;
  font-size: 1.05rem;
  animation: pop 0.35s ease-out;
}

.message strong {
  display: block;
  font-family: var(--font-display);
  font-weight: 400;
  font-size: 1.6rem;
  line-height: 1.1;
}

.message.win strong {
  color: var(--signal);
}

.next {
  align-self: stretch;
  padding: 0.85rem 1rem;
  border: none;
  border-radius: 12px;
  background: var(--ink);
  color: var(--white);
  font-family: var(--font-display);
  font-size: 1rem;
  cursor: pointer;
  box-shadow: 0 4px 0 #000;
  transition: transform 0.12s ease, box-shadow 0.12s ease;
}

.next:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 0 #000;
}

.next:active {
  transform: translateY(3px);
  box-shadow: 0 1px 0 #000;
}

@media (max-width: 720px) {
  .result {
    min-height: 0;
  }
}
</style>
