// Level Two
/* Exercise 1
Develop a small script which generate any number of characters random id:
  fe3jo1gl124g
*/

let char = `fe3jo1gl124g`;
let charID = "";
for (let i = 0; i < 5; i++) {
  let randomID = Math.floor(Math.random() * char.length);
  charID += char[randomID];
}
console.log(charID);

/* Exercise 2
Write a script which generates a random hexadecimal number.
*/
let hexChar = "0123456789ABCDEF";
let hexID = "";
for (let i = 0; i < 5; i++) {
  let hexRandomID = Math.floor(Math.random() * hexChar.length);
  hexID += hexChar[hexRandomID];
}
console.log(hexID);

/* Exercise 3
Write a script which generates a random rgb color number.
*/
const rgb = `rgb(${Math.floor(Math.random() * 256)}, ${Math.floor(
  Math.random() * 256
)}, ${Math.floor(Math.random() * 256)})`;

console.log(rgb);

/* Exercise 4
Using the above countries array, create the following new array.
["ALBANIA", "BOLIVIA", "CANADA", "DENMARK", "ETHIOPIA", "FINLAND", "GERMANY", "HUNGARY", "IRELAND", "JAPAN", "KENYA"]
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
const countriesCase = [];
for (let i = 0; i < countries.length; i++) {
  countriesCase.push(countries[i].toUpperCase());
}
console.log(countriesCase);

/* Exercise 5
Using the above countries array, create an array for countries length'.
*/
const countriesLength = [];
for (let i = 0; i < countries.length; i++) {
  countriesLength.push(countries[i].length);
}
console.log(countriesLength);

/* Exercise 6
Use the countries array to create the following array of arrays:
*/

const result = [];
for (let i = 0; i < countries.length; i++) {
  const country = countries[i];
  const code = country.slice(0, 3).toUpperCase();
  const length = country.length;
  result.push(country, code, length);
}

console.log(result);

/* Exercise 7
In above countries array, check if there is a country or countries containing the word 'land'. If there are countries containing 'land', print it as array. If there is no country containing the word 'land', print 'All these countries are without land'.
*/

const landCountries = [];

for (let i = 0; i < countries.length; i++) {
  const country = countries[i];
  if (country.toLowerCase().includes(`land`)) {
    landCountries.push(country);
  }
}
if (landCountries.length > 0) {
  console.log(landCountries);
} else {
  console.log(`All these countries are without land`);
}

/* Exercise 8
In above countries array, check if there is a country or countries end with a substring 'ia'. If there are countries end with, print it as array. If there is no country containing the word 'ai', print 'These are countries ends without ia'.
*/

const suffixIA = [];

for (let i = 0; i < countries.length; i++) {
  const suffix = countries[i];
  if (suffix.toLowerCase().includes(`ia`)) {
    suffixIA.push(suffix);
  }
}
if (suffixIA.length > 0) {
  console.log(suffixIA);
} else {
  console.log(`These countries end without ai`);
}

/* Exercise 9 
Using the above countries array, find the country containing the biggest number of characters.
*/
let longestChar = countries[0];
for (let i = 1; i < countries.length; i++) {
  if (countries[i].length > longestChar.length) {
    longestChar = countries[i];
  }
}
console.log(longestChar);

/* Exercise 10
Using the above countries array, find the country containing only 5 characters. */
let fiveChar = [];
for (let i = 0; i < countries.length; i++) {
  if (countries[i].length === 5) {
    fiveChar.push(countries[i]);
  }
}
console.log(fiveChar);

/* Exercise 11
Find the longest word in the webTechs array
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
let longestWord = webTechs[0];
for (let i = 1; i < webTechs.length; i++) {
  if (webTechs[i].length > longestWord.length) {
    longestWord = webTechs[i];
  }
}
console.log(longestWord);

/* Exercise 12
Use the webTechs array to create the following array of arrays:
*/

let webTechsArray = [];
for (let i = 0; i < webTechs.length; i++) {
  let language = webTechs[i];
  let index = language.length;
  webTechsArray.push([language, index]);
}
console.log(webTechsArray);

/* Exercise 13
An application created using MongoDB, Express, React and Node is called a MERN stack app. Create the acronym MERN by using the array mernStack
*/
const mernStack = ["MongoDB", "Express", "React", "Node"];

let acronym = "";
for (let i = 0; i < mernStack.length; i++) {
  acronym += mernStack[i][0];
}
console.log(acronym);

/* Exercise 14
Iterate through the array, ["HTML", "CSS", "JS", "React", "Redux", "Node", "Express", "MongoDB"] using a for loop or for of loop and print out the items.
*/

const techArray = [
  "HTML",
  "CSS",
  "JS",
  "React",
  "Redux",
  "Node",
  "Express",
  "MongoDB",
];
for (let i = 0; i < techArray.length; i++) {}
console.log(techArray);

/* Exercise 15
This is a fruit array , ['banana', 'orange', 'mango', 'lemon'] reverse the order using loop without using a reverse method.
*/
const fruit = ["banana", "orange", "mango", "lemon"];
const reverseFruit = [];
for (let i = fruit.length - 1; i >= 0; i--) {
  reverseFruit.push(fruit[i]);
}
console.log(reverseFruit);

/* Exercise 16
Print all the elements of array as shown below.
*/
const fullStack = [
  ["HTML", "CSS", "JS", "React"],
  ["Node", "Express", "MongoDB"],
];
for (const display of fullStack) {
  console.log(display.toUpperCase());
}
