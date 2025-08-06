// 1.Take two numbers from the user and display their sum.
var sum1 = parseFloat(prompt("Enter your Date of Birth"));
var sum2 = parseFloat(prompt("Enter your Lucky number"));

var sum = sum1 + sum2;
alert("The sum is " + sum);

// 2.Write a program to add three numbers entered by the user.
var user1 = parseFloat(prompt("Hello Sir! Enter your ID number"));
var user2 = parseFloat(prompt("Hello Madam! Enter your ID number"));
var user3 = parseFloat(prompt("Hello Sir! Enter your ID number"));

var totalSum = user1 + user2 + user3;
console.log("The sum of Users is " + totalSum);

// 3.Ask the user for two numbers, add them, and show the result using alert().
var num1 = parseInt(prompt("Enter your Total Marks"));
var num2 = parseInt(prompt("Enter your Total Marks"));

var totalMarks = num1 + num2;
alert("Total Marks is " + totalMarks);

// 4.Take two numbers and display their sum, difference, product, and quotient.
var costPrice = parseFloat(prompt("Enter your cost Price"));
var sellPrice = parseFloat(prompt("Enter your sell Price"));

var add = costPrice + sellPrice;
var sub = costPrice - sellPrice;
var product = costPrice * sellPrice;
var quotient = costPrice / sellPrice;
alert(
  "add: " +
    add +
    "\n" +
    "sub: " +
    sub +
    "\n" +
    "product: " +
    product +
    "\n" +
    "quotient:" +
    quotient
);

// 5. Take the user’s name and two numbers, then greet the user with the message and result of addition.
var userName = prompt("What's your name?");
var grossProfit = parseFloat(prompt("Enter the Gross Profit"));
var netProfit = parseFloat(prompt("Enter the Net Profit"));

var allTotal = grossProfit + netProfit;
alert(
  "Hello " +
    userName +
    " ,The Sum of " +
    grossProfit +
    " and " +
    netProfit +
    " is " +
    allTotal
);

// 6.Take two numbers as input, convert them to integers, then add them and show the result in the console.
var number1 = prompt("Whats your price of Bag?");
var number2 = prompt("Whats your price of Notebook?");
var convert1 = parseInt(number1);
var convert2 = parseInt(number2);
var totalNumber = convert1 + convert2;

console.log("Total price of Bag and Notebook is " + totalNumber);

// 7.Take two numbers as input using prompt(), check if both are numbers, then add them. If not, show an error message.
var one = prompt("Enter your first number");
var two = prompt("Enter your second number");
var one1 = parseInt(one);
var two2 = parseInt(two);

if (!isNaN(one1) && !isNaN(two2)) {
  var addition = one1 + two2;
  alert("The sum is " + addition);
} else {
  alert("Sorry! its not  Numbers");
}

//8.Create a program where the user inputs a number and the program adds 10 to it and displays the result
var userInput = parseInt(prompt("write a number"));
var inputAdd = userInput + 10;

alert("After the addition userInput is " + inputAdd);


//9.Take two numbers and display whether their sum is even or odd.
var inputOne = parseInt(prompt("please Enter first number"));
var inputTwo = parseInt(prompt("please Enter Second number"));

var inputSum = inputOne + inputTwo;

if(inputSum % 2 === 0){
  alert("The Sum is even " + inputSum);
}else{
  alert("the Sum is odd " + inputSum );
}
  

//10.Create a simple calculator using prompt() that takes two numbers and an operator (+, -, , /), and performs the correct operation.
var first = parseInt(prompt("Enter the first number"));
var second = parseFloat(prompt("Enter the second number"));
var operator = prompt("Enter an operator (+, -, *, /)");
var result;


if (operator === "+") {
    result = first + second ;
} else if (operator === "-") {
    result = first - second;
} else if (operator === "*") {
    result = first * second;
} else if (operator === "/") {
    if (second !== 0) {
        result = first / second;
    } else {
        alert("Division by zero is not allowed.");
    }
} else {
    alert("Invalid operator entered.");
}
if (result !== undefined) {
    alert("The result is: " + result);
}

