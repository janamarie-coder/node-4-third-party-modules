/*  ---------------------------
💎 Leap Year Challenge
------------------------------
Make an app that determines if a given year is a leap year! 

Read the instructions in the README.md file in this folder.
------------------------------ */

// Accepts a year as user input from the command line with `process.argv` 
let year = process.argv[2];
console.log("year", year);

// Uses the [Moment.js](https://www.npmjs.com/package/moment) library to determine if the year is a leap year
import moment from "moment";

//let isLeap = moment([year]).isLeapYear();

// Outputs a friendly message with the result
if (moment([year]).isLeapYear() === true) {
  console.log(`yay, Phil gets a birthday next year in ${year}`);
} else {
  console.log(`boo, Phil does not get a birthday next year in ${year}`);
}

//if (isLeap) {
 // console.log(`Good news! ${year} is a leap year!`);
// } else {
//  console.log(`Sorry, ${year} is not a leap year!`);
//}
