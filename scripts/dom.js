const titleElem = document.querySelector(".title"); // select the html element with its class name

const paragraphElem = document.querySelector("#text"); // select the html element with its id

const items = document.querySelectorAll(".item"); // select the collection of elements in an array

/* ------------------------------------ */

const ulElem = document.querySelector("ul");

ulElem.setAttribute("id", "items"); // add the id="items" attribute to the ul element

let idValue = ulElem.getAttribute("id"); // get the value of the "id" attribute of the element

ulElem.removeAttribute("id"); // remove the "id" attribute

/* ------------------------------------ */

console.log(ulElem.className); // print the list of classes of element

const isIncluded = ulElem.classList.contains("items"); // check whether the element includes a classname or not

ulElem.classList.add("newClass"); // add the new class to the element

ulElem.classList.remove("items"); // remove the class

ulElem.classList.toggle("items"); // add the class if element doesn't contain class or remove class if contain

/* ------------------------------------ */

const btn = document.querySelector(".btn");

btn.addEventListener("click", function () {
  console.log("the button clicked!"); // add the "click" event to the button
});

/* ------------------------------------ */

document.body.style.backgroundColor = "blue"; // change the style of the element

btn.style.cssText = `
  display: block;
  width: 40px;
  height: 25px;
  background-color: pink;
  color: white;
`; // change the several css styles

window.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    document.body.style.backgroundColor = "green"; // add the "keydown" event to the all of the page
  }
});

/* ------------------------------------ */

const liElem = document.createElement("li"); // create "li" element

liElem.innerHTML = "some text"; // add text to the inner of element

ulElem.appendChild(liElem); // add the created element to its parent element (ul elem)

liElem.remove(); // remove the created element

/* ------------------------------------ */

setInterval(function () {
  console.log("hello JavaScript!"); // print the message every two seconds
}, 2000);

setTimeout(function () {
  console.log("How are you?"); // print the message once after four seconds
}, 4000);

/* ------------------------------------ */

let date = new Date();

console.log(date.getFullYear()); // print the current year

console.log(date.getMonth()); // print the number of month

console.log(date.getDate()); // print the number of day of month

console.log(date.getDay()); // print the number of day of week

console.log(date.getHours()); // print the current hour

console.log(date.getMinutes()); // print the current minute

console.log(date.getSeconds()); // print the current second

/* ------------------------------------ */

const textInput = document.querySelector("#text-input");

let inputValue = textInput.value; // get the user's entry value of input

textInput.addEventListener("blur", function () {
  let inputValue = textInput.value; // add the "blur" event to the input
});

textInput.addEventListener("focus", function () {
  let inputValue = textInput.value; // add the "focus" event to the input
});
