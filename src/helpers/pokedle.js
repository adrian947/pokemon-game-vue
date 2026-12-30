import pokemonApi from "@/api/pokemonApi";
import {
  GENERATIONS,
  TYPE_NAMES,
  prettifyName,
  toPokemon,
} from "@/helpers/getPokemonOptions";

export const MAX_GUESSES = 6;

const LAST_ID = GENERATIONS[0].range[1];
let pokedex = null;

// Lista completa de { id, name }. Se pide una sola vez por sesión.
export async function getPokedex() {
  if (!pokedex) {
    const { data } = await pokemonApi.get("", { params: { limit: LAST_ID } });
    pokedex = data.results
      .map(({ name, url }) => ({
        id: Number(url.match(/\/(\d+)\/?$/)[1]),
        name: prettifyName(name),
      }))
      .filter(({ id }) => id <= LAST_ID);
  }
  return pokedex;
}

export async function getPokemon(id) {
  const { data } = await pokemonApi.get(`${id}`);
  return toPokemon(data);
}

export function inGeneration(id, generationId) {
  const { range } =
    GENERATIONS.find((generation) => generation.id === generationId) ||
    GENERATIONS[0];
  return id >= range[0] && id <= range[1];
}

function normalize(text) {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
}

// Primero los nombres que empiezan con el texto, después los que lo contienen
export function searchPokemon(list, text, limit = 6) {
  const query = normalize(text);
  if (!query) return [];

  const starts = [];
  const contains = [];
  for (const pokemon of list) {
    const position = normalize(pokemon.name).indexOf(query);
    if (position === 0) starts.push(pokemon);
    else if (position > 0) contains.push(pokemon);
  }
  return [...starts, ...contains].slice(0, limit);
}

function generationIndex(id) {
  return GENERATIONS.findIndex(
    (generation) => generation.id !== "all" && inGeneration(id, generation.id)
  );
}

function compareType(guess, secret, slot) {
  const type = guess.types[slot];
  let state = "miss";
  if (type === secret.types[slot]) state = "hit";
  else if (type && secret.types.includes(type)) state = "near";

  return {
    key: `type${slot + 1}`,
    label: `Tipo ${slot + 1}`,
    value: type ? TYPE_NAMES[type] || type : "Ninguno",
    state,
  };
}

function compareNumber(key, label, guess, secret, value) {
  let state = "hit";
  if (guess < secret) state = "higher";
  else if (guess > secret) state = "lower";
  return { key, label, value, state };
}

const decimal = (tenths) => (tenths / 10).toLocaleString("es");

// state: "hit" (igual), "near" (tipo en la otra posición), "miss",
// "higher" (el secreto tiene más) o "lower" (el secreto tiene menos)
export function compareGuess(guess, secret) {
  const guessGeneration = generationIndex(guess.id);

  return [
    compareType(guess, secret, 0),
    compareType(guess, secret, 1),
    compareNumber(
      "generation",
      "Gen.",
      guessGeneration,
      generationIndex(secret.id),
      GENERATIONS[guessGeneration].label
    ),
    compareNumber("height", "Altura", guess.height, secret.height, `${decimal(guess.height)} m`),
    compareNumber("weight", "Peso", guess.weight, secret.weight, `${decimal(guess.weight)} kg`),
  ];
}
