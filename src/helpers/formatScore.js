export function formatScore(score) {
  if (score > 1000 {
    return `${(score / 1000).toFixed(1)}k`;
  }
  return String(score);
}

export function formatStreak(streak) {
  return streak === 1 ? "1 acierto" : `${streak} aciertos`;
}
