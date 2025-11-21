// Level Three

/*Exercise 1
 Copy countries array(Avoid mutation)
 */
const countries = [
  "Albania",
  "Bolivia",
  "Canada",
  "Denmark",
  "Ethiopia",
  "Finland",
  "Germany",
  "Hungary",
  "Ireland",
  "Japan",
  "Kenya",
];

/* Exercise 2
Arrays are mutable. Create a copy of array which does not modify the original. Sort the copied array and store in a variable sortedCountries
*/
const sortedCountries = [countries.sort()];
console.log(sortedCountries);

/* Exercise 3
Sort the webTechs array and mernStack array
*/
const webTechs = [
  "HTML",
  "CSS",
  "JavaScript",
  "React",
  "Redux",
  "Node",
  "MongoDB",
];

const mernStack = ["MongoDB", "Express", "React", "Node"];

const sortWebTechs = [webTechs.sort()];
console.log(sortWebTechs);

const sortMernStack = [mernStack.sort()];
console.log(mernStack);

/* Exercise 4
Extract all the countries contain the word 'land' from the countries array and print it as array
*/
let landCountries = [];
for (let i = 0; i < countries.length; i++) {
  const country = countries[i];
  if (country.toLowerCase().includes(`land`)) {
    landCountries.push(country);
  }
}
if (landCountries.length > 0) {
  console.log(landCountries);
}

/* Exercise 5
Find the country containing the hightest number of characters in the countries array
*/
let longestChar = countries[0];
for (let i = 1; i < countries.length; i++) {
  if (countries[i].length > longestChar.length) {
    longestChar = countries[i];
  }
}
console.log(longestChar);

/* Exercise 6
Extract all the countries containing only four characters from the countries array and print it as array
*/
let fourChar = [];
for (let i = 0; i < countries.length; i++) {
  if (countries[i].length === 4) {
    fourChar.push(countries[i]);
  } else {
    console.log(`Doesn't Exist`);
  }
}

/* Exercise 7
Extract all the countries containing two or more words from the countries array and print it as array
*/
let moreWords = [];
for (let i = 0; i < countries.length; i++) {
  if (countries[i] >= 2) {
    moreWords.push(countries[i]);
  } else {
    console.log(`Contains only one word `);
  }
}

/* Exercise 8
Reverse the countries array and capitalize each country and stored it as an array
*/
let reversedCountry = [];
for (let i = countries.length - 1; i >= 0; i--) {
  reversedCountry.push(countries[i]);
}
console.log(reversedCountry);
