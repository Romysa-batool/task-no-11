// + , - , * , / , % operators
let price = 100;
let tax = 50;
let total;

 total = price + tax;
console.log(total);
 total = price - tax;
 console.log(total);
 total = price * tax;
 console.log(total);
 total = price / tax;
 console.log(total);
total = price % tax;
console.log(total);

// assignment operators

 let x = 10;    // simple assignment operator
// +=
 let score = 50;

score += 10;

console.log(score);

// -=
let money = 1000;

money -= 200;

console.log(money);


let Age = 18;

console.log(Age >= 18);
console.log(5 == "5");
console.log(5 === "5");
console.log(10 == "10");
console.log(10 === "10");
// AND OPERATOR
let username = "romysa";
let password = "romysa1234";

console.log(username === "romysa" && password === "romysa1234");
// OR OPERATOR
let Day = "Sunday";

console.log(Day === "Saturday" || Day === "Sunday");
// NOT OPERATOR
let isLoggedIn = false;

console.log(!isLoggedIn);
// UNARY OPERATOR
let count = 5;

count++;

console.log(count);


let lives = 3;

lives--;

console.log(lives);

// TERNARY OPERATOR
let age = 20;

let result = age >= 18 ? "Adult" : "Minor";

console.log(result);

// IF STATEMENT
let grade = 20;

if (grade >= 18) {
  console.log("You are passed");
}

//  IF ELSE STATEMENT
let marks = 45;

if (marks >= 50) {
  console.log("Pass");
} else {
  console.log("Fail");
}


// IF ELSE IF STATEMENT
let Marks = 75;

if (Marks >= 90) {
  console.log("A Grade");
}
else if (Marks >= 70) {
  console.log("B Grade");
}
else if (Marks >= 50) {
  console.log("C Grade");
}
else {
  console.log("Fail");
}
// switch statement

let day = "Monday";

switch(day) {

case "Monday":
console.log("Start of week");
break;

case "Friday":
console.log("Weekend coming");
break;

case "Sunday":
console.log("Holiday");
break;

default:
console.log("Normal day");

}