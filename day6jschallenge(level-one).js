// Level 1

/* Exercise 1
Iterate 0 to 10 using for loop, do the same using while and do while loop
*/

for (let i = 0; i <= 10; i++) {
  console.log(i);
}

let j = 0;
while (j <= 10) {
  console.log(j);
  j++;
}

let k = 0;
do {
  console.log(k);
  k++;
} while (k <= 10);

/* Exercise 2
Iterate 10 to 0 using for loop, do the same using while and do while loop
*/
// for
for (let a = 10; a >= 0; a--) {
  console.log(a);
}

// while
let b = 10;
while (b >= 0) {
  console.log(b);
  b--;
}

// dowhile
let c = 10;
do {
  console.log(c);
  c--;
} while (c >= 0);

/* Exercise 3
Iterate 0 to n using for loop
*/

/* Exercise 4
Write a loop that makes the following pattern using console.log():
*/

for (let i = 0; i <= 6; i++) {
  console.log(`#`.repeat(i));
}

/* Exercise 5
Use loop to print the following pattern:
*/

for (let i = 0; i <= 9; i++) {
  console.log(`${i}*${i}= ${i * i}`);
}

/* Exercise 6
Use loop to print the following pattern:
*/

for (let j = 0; j <= 9; j++) {
  console.log(`${j} ${j ** 2} ${j ** 3}`);
}

/* Exercise 7
Use for loop to iterate from 0 to 100 and print only even numbers
*/
for (let i = 1; i <= 100; i++) {
  if (i % 2 === 0) {
    console.log(i);
  }
}

/* Exercise 8
Use for loop to iterate from 0 to 100 and print only odd numbers
*/
for (let i = 1; i <= 100; i++) {
  if (i % 2 !== 0) {
    console.log(i);
  }
}

/* Exercise 9
Use for loop to iterate from 0 to 100 and print only prime numbers
*/
for (let i = 1; i <= 100; i++) {}

/* Exercise 10
Use for loop to iterate from 0 to 100 and print the sum of all numbers.
*/
let sum = 0;
for (let i = 1; i <= 100; i++) {
  console.log((sum += i));
}
/* Exercise 11
Use for loop to iterate from 0 to 100 and print the sum of all numbers.
*/
let sumEven = 0;
let sumOdd = 0;
for (let i = 1; i <= 100; i++) {
  if (i % 2 === 0) {
    sumEven += i; //adding even numbers
  } else {
    sumOdd += i;
  }
}

console.log(`Sum of even:`, sumEven);
console.log(`Sum of odd:`, sumOdd);

/* Exercise 12
Use for loop to iterate from 0 to 100 and print the sum of all evens and the sum of all odds. Print sum of evens and sum of odds as array
*/
const arr = [sumEven, sumOdd];
console.log(arr);

/* Exercise 13
Develop a small script which generate array of 5 random numbers
*/
const arrNum = [];
for (let i = 0; i < 5; i++) {
  arrNum.push(Math.floor(Math.random() * 15));
}
console.log(arrNum);

/* Exercise 14
Develop a small script which generate array of 5 random numbers and the numbers must be unique
*/
const randomNum = [];
for (let i = 0; i < 5; i++) {
  const uniqueNum = Math.floor(Math.random() * 70);
  if (!randomNum.includes(uniqueNum)) {
    randomNum.push(uniqueNum);
  }
}
console.log(randomNum);

/* Exercise 15
Develop a small script which generate a six characters random id:
*/

let char = `ABCdfrtgh56678903klllssj8790`;
let charID = "";
for (let i = 0; i < 6; i++) {
  let randomChar = Math.floor(Math.random() * char.length);
  charID += char[randomChar];
}
console.log(charID);

// 2nd
let secondChar = `Dcvfgjhj76890oplkj`;
let secondCharID = "";
for (let i = 0; i < 6; i++) {
  let secondRandomChar = Math.floor(Math.random() * secondChar.length);
  secondCharID += secondChar[secondRandomChar];
}
console.log(secondCharID);
