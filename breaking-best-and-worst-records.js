// Maria plays college basketball and wants to go pro. Each season she maintains a record of her play. She tabulates the number of times she breaks her season record for most points and least points in a game. Points scored in the first game establish her record for the season, and she begins counting from there.
// Example
// scores = (12,24, 10,24)

// Given the scores for a season, determine the number of times Maria breaks her records for most
// and least points scored during the season.
// Function Description
// Complete the breakingRecords function in the editor below.
// breaking Records has the following parameters):
// • int scoresin]: points scored per game
// Returns
// •int[2): An array with the numbers of times she broke her records. Index 0 is for breaking most
// points records, and index 1 is for breaking least points records.
// Input Format
// The first line contains an integer n, the number of games.
// The second line contains n space-separated integers describing the respective values of score, scorel....,scoren-l.
// Constraints
// • 1≤n ≤ 1000
// • 0 ≤ scores(i] ≤ 10%
// Sample Input O
// 0 5 20 20 4 5 2 25
// Sample Output O
// 24

//Solution

const breakingRecords = (scores) => {
  let minValue = scores[0];
  let maxValue = scores[0];
  let minScore = 0;
  let maxScore = 0;

  for (let i = 1; i < scores.length; i++) {
    if (scores[i] > maxValue) {
      maxValue = scores[i];
      maxScore++;
    } else if (scores[i] < minValue) {
      minValue = scores[i];
      minScore++;
    }
  }
  return [maxScore, minScore];
};
