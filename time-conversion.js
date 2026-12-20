// Given a time in -hour AM/PM format, convert it to military (24-hour) time.

// Note: - 12:00:00AM on a 12-hour clock is 00:00:00 on a 24-hour clock.
// - 12:00:00PM on a 12-hour clock is 12:00:00 on a 24-hour clock.

// Return '12:01:00'.

// Return '00:01:00'.

// Function Description

// Complete the  function with the following parameter(s):

// : a time in  hour format
// Returns

// : the time in  hour format
// Input Format

// A single string  that represents a time in -hour clock format (i.e.:  or ).

// Constraints

// All input times are valid
// Sample Input 0

// 07:05:45PM
// Sample Output 0

// 19:05:45

// Solution

const timeConversion = (s) => {
  let timeArr = s.split(":");
  let lastItem = timeArr[2][2];
  if (lastItem === "A" && timeArr[0] === "12") {
    return ["00", timeArr[1], timeArr[2].slice(0, 2)].join(":");
  } else if (lastItem === "P" && timeArr[0] === "12") {
    return ["12", timeArr[1], timeArr[2].slice(0, 2)].join(":");
  } else if (lastItem === "P") {
    return [Number(timeArr[0]) + 12, timeArr[1], timeArr[2].slice(0, 2)].join(
      ":",
    );
  } else {
    return [timeArr[0], timeArr[1], timeArr[2].slice(0, 2)].join(":");
  }
};
