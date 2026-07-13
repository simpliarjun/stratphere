/**
 * Calculates the decayed score based on inactivity period, with a floor of 40% of the original score.
 * 
 * @param baseScore The original score before decay.
 * @param daysInactive The number of days the user has been inactive.
 * @returns The new decayed score rounded to the nearest integer.
 */
export const computeScoreDecay = (baseScore: number, daysInactive: number): number => {
  const decayFactor = Math.max(0.4, 1.0 - 0.15 * Math.log10(1 + daysInactive / 30));
  return Math.round(baseScore * decayFactor);
};

// Platform weights for composite score calculation
export const PLATFORM_WEIGHTS: Record<string, number> = {
  github: 0.20,
  leetcode: 0.25,
  codeforces: 0.25,
  stackoverflow: 0.10,
  hackerrank: 0.10,
  gitlab: 0.10
};

/**
 * Calculates a composite score based on individual platform scores and their respective weights.
 *
 * @param platformScores A record of platform names to their respective scores.
 * @returns The calculated composite score rounded to the nearest integer.
 */
export const calculateCompositeScore = (platformScores: Record<string, number>): number => {
  // Simplified placeholder calculation
  let total = 0;
  for (const [platform, score] of Object.entries(platformScores)) {
    if (PLATFORM_WEIGHTS[platform]) {
      total += score * PLATFORM_WEIGHTS[platform];
    }
  }
  return Math.round(total);
};
