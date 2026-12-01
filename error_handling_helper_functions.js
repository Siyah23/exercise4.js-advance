// TODO: Create a function that validates user input 
function validatesUserInput(name, age){
  if (typeof name !== "string") {
    throw new TypeError("Name must be a string.");
  }
  if (typeof age !== "number") {
    throw new TypeError("Age must be a number.");
  }
  if (age < 18 || age > 25) {
    throw new RangeError("Age must be between 18 and 25.");
  }
  return "User information is valid.";
}
try {
  console.log(validatesUserInput(10, 26));
} catch(error){
  console.log("Error:", error.message);
}

// TODO: Create a function that demonstrates multiple error types 
function demonstratesErrors(){
  //Type Error
  try {
    let number = 10;
    number.toUpperCase();
  } catch (error) {
    console.log("TypeError:", error.message);
  }

  //ReferenceError
  try {
    console.log(unknownVariable);
  } catch (error) {
    console.log("TypeError:", error.message);
  }

  //CustomError
  try {
    throw new ("This is a custom error.")
  } catch (error) {
    console.log("TypeError:", error.message);
  }
}
demonstratesErrors();

// TODO: Create a collection of helper functions for string manipulation 
//Convert text to uppercase
function toUpperCaseText(text){
  return text.toUpperCase();
}

//Reverse a string
function reverseString(text){
  return text.split("").reverse().join("");
}

//Count the number of characters
function countCharacters(text){
  return text.length;
}

//Remove extra spaces
function removeSpaces(text){
  return text.trim();
}
console.log("Uppercase:", toUpperCaseText("hello"));
console.log("Reversed:", reverseString("Hello"));
console.log("Characters:", countCharacters("Hello"));
console.log("Without spaces:", removeSpaces(" Hello World "));

// TODO: Create helper functions for array operations 
function getArraySum(numbers){
  return numbers.reduce((total, number) => total + number, 0);
}

function getLargestNumber(numbers){
  return Math.max(...numbers);
}

function getSmallestNumber(numbers){
  return Math.min(...numbers);
}
let numbers = [10, 5, 25, 30, 15]
console.log("Array:", numbers);
console.log("Sum:", getArraySum(numbers));
console.log("Largest:", getLargestNumber(numbers));
console.log("Smallest:", getSmallestNumber(numbers));

