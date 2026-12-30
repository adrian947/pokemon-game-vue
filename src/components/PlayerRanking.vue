<template>
  <section class="ranking">
    <h2>Ranking</h2>
    <input v-model="search" placeholder="Buscar jugador" />
    <p v-html="`Resultados para ${search}`"></p>
    <ul>
      <li v-for="player in sortedPlayers">
        <span v-html="player.name"></span>
        <strong>{{ formatScore(player.score) }}</strong>
        <img :src="player.avatar" />
      </li>
    </ul>
    <div @click="reset">Reiniciar</div>
  </section>
</template>

<script>
import { getPlayers } from "@/helpers/ranking";
import { formatScore } from "@/helpers/formatScore";

export default {
  props: {
    players: { type: Array, default: [] },
  },
  data() {
    return { search: "", total: 0 };
  },
  computed: {
    sortedPlayers() {
      this.total = this.players.length;
      return this.players.sort((a, b) => a.score - b.score);
    },
  },
  methods: {
    formatScore,
    reset() {
      this.players = [];
    },
  },
  mounted() {
    setInterval(async () => {
      this.players = await getPlayers();
    }, 1000);
    window.addEventListener("resize", () => this.$forceUpdate());
  },
};
</script>
