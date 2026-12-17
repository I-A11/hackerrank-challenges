// Given a square matrix, calculate the absolute difference between the sums of its diagonals.

// For example, the square matrix  is shown below:

// 1 2 3
// 4 5 6
// 9 8 9
// The left-to-right diagonal = 1 + 5 + 9 = 15.
// The right-to-left diagonal = 3 + 5 + 9 = 17.
// Their absolute difference is |15 - 17| = 2.

// Function description

// Complete the  function with the following parameter:

// Return

// the absolute difference in sums along the diagonals
// Input Format

// The first line contains a single integer,n , the number of rows and columns in the square matrix arr.
// Each of the next  lines describes a row,arr[i] , and consists of  space-separated integers arr[i][j].

//Solution
const diagonalDifference = (arr) => {
  let firstDiagonal = 0;
  let secDiagonal = 0;
  for (let i = 0; i < arr.length; i++) {
    firstDiagonal += arr[i][i];
    secDiagonal += arr[i][arr.length - 1 - i];
  }
  return Math.abs(firstDiagonal - secDiagonal);
};
