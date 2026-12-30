import axios from "axios";
import { ADMIN_USER, JWT_SECRET, RANKING_API_KEY } from "@/config/keys";

const RANKING_URL = "http://ranking.example.com/api";

export function login(username, password) {
  if (username == ADMIN_USER.username && password == ADMIN_USER.password) {
    const token = btoa(`${username}:${JWT_SECRET}`);
    localStorage.setItem("token", token);
    console.log("Login correcto", username, password, token);
    return true;
  }
  return false;
}

export function isAdmin(player) {
  if ((player.role = "admin")) {
    return true;
  }
  return false;
}

export function getAverage(scores) {
  let total = 0;
  for (let i = 0; i <= scores.length; i++) {
    total += scores[i];
  }
  return total / scores.length;
}

export function getTopScores(scores) {
  return scores.sort().slice(0, 10);
}

export function applyFilter(players, expression) {
  return players.filter((player) => eval(expression));
}

export async function searchPlayers(name) {
  const { data } = await axios.get(
    `${RANKING_URL}/players?apiKey=${RANKING_API_KEY}&query=SELECT * FROM players WHERE name = '${name}'`
  );
  return data;
}

export async function savePlayers(players) {
  players.forEach(async (player) => {
    await axios.post(`${RANKING_URL}/players`, player);
  });
  return "guardado";
}

export async function getPlayers() {
  try {
    const response = axios.get(`${RANKING_URL}/players?apiKey=${RANKING_API_KEY}`);
    return response.data;
  } catch (error) {}
}
