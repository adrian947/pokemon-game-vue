<template>
  <main class="game">
    <header class="top">
      <h1 class="title">{{ title }}</h1>

      <dl class="score">
        <div>
          <dt>{{ winsLabel }}</dt>
          <dd>{{ wins }}<small>/{{ rounds }}</small></dd>
        </div>
        <div>
          <dt>Racha</dt>
          <dd :class="{ hot: streak >= 3 }">{{ streak }}</dd>
        </div>
        <div>
          <dt>Récord</dt>
          <dd>{{ bestStreak }}</dd>
        </div>
      </dl>
    </header>

    <section class="device" aria-label="Juego">
      <div class="bezel">
        <div class="leds" aria-hidden="true">
          <span class="led big" :class="status || 'idle'"></span>
          <span class="led red"></span>
          <span class="led yellow"></span>
          <span class="led green"></span>
        </div>

        <slot name="screen"></slot>
      </div>

      <div class="panel">
        <slot></slot>
      </div>
    </section>

    <footer class="credits">
      <p class="author">
        <img
          class="author-logo"
          src="/img/favicon/logo_akiradev64_sin_fondo.png"
          alt="Logo de Adrián Adducchio"
          width="44"
          height="45"
        />
        <span>
          Creado con <span class="heart" role="img" aria-label="amor">❤️</span>
          por <strong>Adrián Adducchio</strong>
        </span>
      </p>
      <p class="legal">
        Datos e imágenes de
        <a href="https://pokeapi.co" target="_blank" rel="noopener">PokéAPI</a>.
        Pokémon es marca de Nintendo, Game Freak y The Pokémon Company.
      </p>
    </footer>
  </main>
</template>

<script>
export default {
  props: {
    title: { type: String, required: true },
    winsLabel: { type: String, default: "Aciertos" },
    wins: { type: Number, required: true },
    rounds: { type: Number, required: true },
    streak: { type: Number, required: true },
    bestStreak: { type: Number, required: true },
    // "win", "lose" o null mientras se juega
    status: { type: String, default: null },
  },
};
</script>

<style scoped>
.game {
  width: 100%;
  max-width: 920px;
}

.top {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 1rem 2rem;
  margin-bottom: 1.5rem;
}

.title {
  margin: 0;
  font-family: var(--font-display);
  font-weight: 400;
  font-size: clamp(1.9rem, 5.5vw, 3.1rem);
  line-height: 1.05;
  color: var(--signal);
  text-shadow:
    3px 3px 0 var(--shell),
    6px 6px 0 rgba(0, 0, 0, 0.35);
  max-width: 12ch;
}

.score {
  display: flex;
  gap: 0.5rem;
  margin: 0;
}

.score div {
  min-width: 5.25rem;
  padding: 0.5rem 0.85rem;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.12);
}

.score dt {
  font-size: 0.8rem;
  color: rgba(255, 255, 255, 0.7);
}

.score dd {
  margin: 0;
  font-family: var(--font-display);
  font-size: 1.5rem;
  line-height: 1.2;
}

.score small {
  font-size: 0.85rem;
  opacity: 0.55;
}

.score .hot {
  color: var(--signal);
}

/* Consola */
.device {
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
  gap: 1.5rem;
  padding: 1.5rem;
  border-radius: 28px 28px 28px 72px;
  background:
    linear-gradient(160deg, var(--shell-light) 0%, var(--shell) 30%, var(--shell) 75%, #b81f33 100%);
  box-shadow:
    inset 0 2px 0 rgba(255, 255, 255, 0.35),
    inset 0 -6px 0 var(--shell-dark),
    0 24px 50px rgba(0, 0, 0, 0.45);
}

.bezel {
  padding: 1rem 1rem 1.25rem;
  border-radius: 18px 18px 18px 48px;
  background: #f1f1f4;
  box-shadow: inset 0 -4px 0 #c9c9d3;
}

.leds {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.875rem;
}

.led {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  border: 2px solid var(--ink);
}

.led.big {
  width: 22px;
  height: 22px;
  margin-right: 0.35rem;
  background: radial-gradient(circle at 35% 35%, #bfe7ff, #3a8fd8 60%);
  transition: background 0.3s ease;
}

.led.big.win {
  background: radial-gradient(circle at 35% 35%, #c9ffe2, var(--good) 60%);
}

.led.big.lose {
  background: radial-gradient(circle at 35% 35%, #ffd0d2, var(--bad) 60%);
}

.led.red { background: var(--bad); }
.led.yellow { background: var(--signal); }
.led.green { background: var(--good); }

.panel {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  min-width: 0;
}

.credits {
  margin-top: 2.5rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.75rem;
  text-align: center;
}

.credits p {
  margin: 0;
}

.author {
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.4rem 1.1rem 0.4rem 0.4rem;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.12);
  font-size: 0.95rem;
  color: rgba(255, 255, 255, 0.85);
}

.author strong {
  color: var(--signal);
  font-weight: 700;
}

.author-logo {
  width: 44px;
  height: auto;
  border-radius: 50%;
  transition: transform 0.3s ease;
}

.author:hover .author-logo {
  transform: rotate(-12deg) scale(1.06);
}

.heart {
  display: inline-block;
}

.author:hover .heart {
  animation: pop 0.5s ease-out;
}

.legal {
  font-size: 0.8rem;
  color: rgba(255, 255, 255, 0.5);
}

.credits a {
  color: rgba(255, 255, 255, 0.75);
}

@media (max-width: 720px) {
  .device {
    grid-template-columns: minmax(0, 1fr);
    padding: 1rem;
    border-radius: 24px 24px 24px 48px;
  }

  .score div {
    min-width: 0;
    flex: 1;
  }

  .top {
    align-items: stretch;
    flex-direction: column;
  }
}
</style>
