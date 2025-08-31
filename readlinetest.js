// Import readline-sync
const input = require("readline-sync");

// Prompt the user for their name and greet them
let userName = input.question("Enter your name? ");
console.log("Hello " + userName + "!" + "\n" + "Welcome to the JavaScript Quiz on Values, Data Types, and Operations" );

// Ask 5 questions
let answer1 = input.question("Q1: What keyword is used to declare a variable in JavaScript? ");
let answer2 = input.question("Q2: How do you determine the data type of a variable in JavaScript? ");
let answer3 = input.questionInt("Q3: What is the result of '8' + 4 in JavaScript? ");
let answer4 = input.question("Q4: Name one complex data type in javascript? ");
console.log("Q5:Enter two numbers to perform multiplication operation ");
let num1 = input.questionInt("Enter the first number:"  );
let num2 = input.questionInt("Enter the second number:"  );
let result = num1 * num2;



// Print answers back to the user
console.log("\nThanks for your responses! Here’s what you answered:");
console.log("1. Variable declaration keyword:" + answer1);
console.log("2. Data type of a variable is determined using:" + answer2);
console.log("3. '8' + 4 result:" + answer3);
console.log("4. One complex data type:" + answer4);
console.log("5. Multiplication of the two numbers entered:" + result);

console.log("\nGreat job, " + userName + "! You have successfully completed the quiz!");

