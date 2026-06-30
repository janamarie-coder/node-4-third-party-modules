/* ---------------------------
💎 Sign Finder Challenge
------------------------------
Create a Node.js app that determines the astrological and zodiac signs for the user based on their birthday.

Read the instructions in the README.md file in this folder.
---------------------------- */

import horoscope from "horoscope";

let month = Number(process.argv[2]);
let day = Number(process.argv[3]);
let year = Number(process.argv[4]);

console.log("month", month);
console.log("day", day);
console.log("year", year);
console.log("horoscope", horoscope);


let astro = horoscope.getSign({ month: month, day: day });
let zodiac = horoscope.getZodiac(year);

console.log(`Your astrological sign is ${astro} and your zodiac sign is ${zodiac}`);