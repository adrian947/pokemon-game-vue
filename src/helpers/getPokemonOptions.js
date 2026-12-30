import pokemonApi from "@/api/pokemonApi";

export const GENERATIONS = [
  { id: "all", label: "Todas", range: [1, 1025] },
  { id: "1", label: "I", region: "Kanto", range: [1, 151] },
  { id: "2", label: "II", region: "Johto", range: [152, 251] },
  { id: "3", label: "III", region: "Hoenn", range: [252, 386] },
  { id: "4", label: "IV", region: "Sinnoh", range: [387, 493] },
  { id: "5", label: "V", region: "Teselia", range: [494, 649] },
  { id: "6", label: "VI", region: "Kalos", range: [650, 721] },
  { id: "7", label: "VII", region: "Alola", range: [722, 809] },
  { id: "8", label: "VIII", region: "Galar", range: [810, 905] },
  { id: "9", label: "IX", region: "Paldea", range: [906, 1025] },
];

export const TYPE_NAMES = {
  normal: "Normal",
  fire: "Fuego",
  water: "Agua",
  grass: "Planta",
  electric: "Eléctrico",
  ice: "Hielo",
  fighting: "Lucha",
  poison: "Veneno",
  ground: "Tierra",
  flying: "Volador",
  psychic: "Psíquico",
  bug: "Bicho",
  rock: "Roca",
  ghost: "Fantasma",
  dragon: "Dragón",
  dark: "Siniestro",
  steel: "Acero",
  fairy: "Hada",
};

function randomUniqueIds([min, max], count) {
  const ids = new Set();
  while (ids.size < count) {
    ids.add(Math.floor(Math.random() * (max - min + 1)) + min);
  }
  return [...ids];
}

export function prettifyName(name) {
  return name
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export function toPokemon({ id, name, types, sprites, height, weight }) {
  return {
    id,
    name: prettifyName(name),
    types: types.map(({ type }) => type.name),
    height, // decímetros
    weight, // hectogramos
    image:
      sprites.other?.["official-artwork"]?.front_default ||
      sprites.other?.home?.front_default ||
      sprites.front_default,
  };
}

async function getPokemonOptions(generationId = "all", count = 4) {
  const generation =
    GENERATIONS.find(({ id }) => id === generationId) || GENERATIONS[0];

  const ids = randomUniqueIds(generation.range, count);
  const responses = await Promise.all(ids.map((id) => pokemonApi.get(`${id}`)));

  return responses.map(({ data }) => toPokemon(data));
}

export default getPokemonOptions;
