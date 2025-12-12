// this is the single-line comment

/*

multi-line comment
multi-line comment
multi-line comment

*/

/* ------------------------------------ */

let firstName = "Kamyar";
let age = 21;
let isActive = true; // declare some variables with "let"

const language = "html"; // declare variable with "const" --> can't change its value

console.log("Hello Javascript :)"); // print something in the console

console.log(language); // print some variable

console.log(`my name is ${firstName}`); // use backtiks `` to merge variable value in string

let variableType = typeof isActive; // use "typeof" to get the type of variable
console.log(variableType);

/* ------------------------------------ */

let result = 3 / 0; // output --> "infinity"

result = "js" - 23; // output --> "NaN"

let checkNaN = isNaN(result); // "isNaN" method checks NaN status

let lastName;
console.log(lastName); // output --> "undefined"

/* ------------------------------------ */

alert("Hello css :)"); // print something in the browser ui

let userName = prompt("Please enter your name here"); // get user input from browser ui

/* ------------------------------------ */

let stringNum = "2343";

let convertedToNumber = Number(stringNum); // convert string or boolean to the number

convertedToNumber = +stringNum; // convert to number in the short syntax

let realNum = 34;

let convertedToString = String(realNum); // convert number or boolean to the string

let convertedToBool = Boolean(realNum); // convert string or number to the boolean

/* ------------------------------------ */

let score = 14;

let validation = score > 10 ? "good" : "bad"; // ternary condition

if (score > 10) {
  // equivalent to this
  validation = "good";
} else {
  validation = "bad";
}

/* ------------------------------------ */

let fruit = "apple";

if (fruit === "apple") {
  // use === to validate equality in Javascript
  console.log("I like that!");
}

/* ------------------------------------ */

function addNumbers(num1 = 0, num2 = 0) {
  // declare function with default values for parameters
  return num1 + num2;
}

/* ------------------------------------ */

let string1 = "university";
let string2 = "school";

let stringLength = string1.length; // get the length of string

let concatinatedStrings = string1.concat(string2); // concat strings

let string3 = "   spaces  ";
let trimmedString = string3.trim(); // remove whitespaces from first and from end of string

let toUpperString = string1.toUpperCase(); // convert to uppercase
let toLowerString = string1.toLowerCase(); // convert to lowercase

let isIncluded = string2.includes("choo"); // check string is include other substring or not

let indexOfString = string2.indexOf("choo"); // return the index of input substring if included or return -1

let slicedString = string1.slice(4, 8); // return the part of input string

let string4 = "good game";
let replacedSting = string4.replace("good", "bad"); // replace the specified substring with other substring

let string5 = "I live in Iran";
let convertedToArray = string5.split(" "); // convert string to array based on the splitter

/* ------------------------------------ */

let num1 = 14.5;

let resultedNumber = Math.ceil(num1); // round number to up

resultedNumber = Math.floor(num1); // round number to down

let randomNumber = Math.random(); // generate random number between 0 and 1

/* ------------------------------------ */

let productInfo = {
  // declare object
  id: "56657",
  title: "laptop",
  brand: "asus",
  price: 1500,
};

console.log(productInfo.price); // get the value of an object key
console.log(productInfo["price"]); // other way to get the value

productInfo.color = "gray"; // add new key-value to object

delete productInfo.title; // delete key-value from object

for (let key in productInfo) {
  console.log(key, productInfo[key]); // loop over the object
}

/* ------------------------------------ */

let countries = ["italy", "spain", "russia", "france", "germany"]; // declare an array

let arrayLength = countries.length; // get the length of array

console.log(countries[2]); // access to value of array index

countries.splice(2, 1); // remove the item based on its index

for (let item of countries) {
  console.log(item); // loop over an array
}

countries.push("canada"); // insert item at the end of array
countries.pop(); // remove last item of array

countries.unshift(); // insert item at the first of array
countries.shift(); // remove the first item of array

let stringArray = countries.join(","); // convert array to string

let isExist = countries.includes("iran"); // check array is include specified item or not

let itemIndex = countries.indexOf("russia"); // return the index of input item if included or return -1

let slicedArray = countries.slice(2, 5); // return the part of array

let products = [
  { id: 1, title: "milk", price: 20 },
  { id: 2, title: "bread", price: 5 },
  { id: 3, title: "shirt", price: 180 },
  { id: 4, title: "shoes", price: 300 },
];

products.forEach(function (item) {
  console.log(item); // another way to loop over an array using callback func
});

let findedIndex = products.findIndex(function (item) {
  return item.title === "bread"; // find the index of specified item
});

let filteredProducts = products.filter(function (item) {
  return item.price > 100; // ruturn array which its items has price higher than 100
});

let mappedArray = products.map(function (item) {
  return (item.price += 20); // add 20$ to the price of all items and returned new array
});

/* -------------------------- Finish --------------------------- */
