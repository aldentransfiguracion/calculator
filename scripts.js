function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  return a / b;
}

let numberA = 0;
let numberB = 0;
let result = 0;
let operator = "";
const operators = ["+", "-", "*", "/"];

// Switch: many fixed cases of one value → readable.
// If/else: complex conditions → flexible.
// Map: simplest for value→action routing.

const display = document.querySelector("#display");
display.textContent = "";

//Numbers
const one = document.querySelector("#one");
one.addEventListener("click", () => {
  display.textContent += "1";
});
const two = document.querySelector("#two");
two.addEventListener("click", () => {
  display.textContent += "2";
});
const three = document.querySelector("#three");
three.addEventListener("click", () => {
  display.textContent += "3";
});
const four = document.querySelector("#four");
four.addEventListener("click", () => {
  display.textContent += "4";
});
const five = document.querySelector("#five");
five.addEventListener("click", () => {
  display.textContent += "5";
});
const six = document.querySelector("#six");
six.addEventListener("click", () => {
  display.textContent += "6";
});
const seven = document.querySelector("#seven");
seven.addEventListener("click", () => {
  display.textContent += "7";
});
const eight = document.querySelector("#eight");
eight.addEventListener("click", () => {
  display.textContent += "8";
});
const nine = document.querySelector("#nine");
nine.addEventListener("click", () => {
  display.textContent += "9";
});
const zero = document.querySelector("#zero");
zero.addEventListener("click", () => {
  display.textContent += "0";
});

//Helpers
function validateNumber() {
  if (operators.includes(display.textContent[display.textContent.length - 1])) {
    alert("Insert a number");
    return false;
  }
  return true;
}

//Operators
const plusOperator = document.querySelector("#plus");
plusOperator.addEventListener("click", () => {
  if (!validateNumber()) return;
  display.textContent += "+";
  if (numberA) {
    const operator = [...display.textContent].find((char) =>
      operators.includes(char)
    );
    numberB = parseInt(display.textContent.split(operator)[1]);
    if (numberB !== 0 && !numberB) return;
    calculate(numberA, numberB, operator);
    display.textContent += "+";
  } else {
    numberA = parseInt(display.textContent.split("+")[0]);
  }
});

const minusOperator = document.querySelector("#minus");
minusOperator.addEventListener("click", () => {
  if (!validateNumber()) return;
  display.textContent += "-";
  if (numberA) {
    const operator = [...display.textContent].find((char) =>
      operators.includes(char)
    );
    numberB = parseInt(display.textContent.split(operator)[1]);
    if (numberB !== 0 && !numberB) return;
    calculate(numberA, numberB, operator);
    display.textContent += "-";
  } else {
    numberA = parseInt(display.textContent.split("-")[0]);
  }
});

const multiplyOperator = document.querySelector("#multiply");
multiplyOperator.addEventListener("click", () => {
  if (!validateNumber()) return;
  display.textContent += "*";
  if (numberA) {
    const operator = [...display.textContent].find((char) =>
      operators.includes(char)
    );
    numberB = parseInt(display.textContent.split(operator)[1]);
    if (numberB !== 0 && !numberB) return;
    calculate(numberA, numberB, operator);
    display.textContent += "*";
  } else {
    numberA = parseInt(display.textContent.split("*")[0]);
  }
});

const divideOperator = document.querySelector("#divide");
divideOperator.addEventListener("click", () => {
  if (!validateNumber()) return;
  display.textContent += "/";
  if (numberA) {
    const operator = [...display.textContent].find((char) =>
      operators.includes(char)
    );
    numberB = parseInt(display.textContent.split(operator)[1]);
    if (numberB !== 0 && !numberB) return;
    calculate(numberA, numberB, operator);
    display.textContent += "/";
  } else {
    numberA = parseInt(display.textContent.split("/")[0]);
  }
});

const clear = document.querySelector("#clear");
clear.addEventListener("click", () => {
  display.textContent = "";
  numberA = 0;
  numberB = 0;
  operator = "";
});

const equal = document.querySelector("#equal");
equal.addEventListener("click", () => {
  const operator = [...display.textContent].find((char) =>
    operators.includes(char)
  );
  numberA = parseInt(display.textContent.split(operator)[0]);
  numberB = parseInt(display.textContent.split(operator)[1]);
  if (!numberA || !numberB) {
    alert("Error: Missing number");
  } else {
    calculate(numberA, numberB, operator);
  }
});

const operations = {
  "+": add,
  "-": subtract,
  "*": multiply,
  "/": divide,
};

function calculate(a, b, operator) {
  const result = operations[operator](a, b);
  if (operator === "/" && b === 0) {
    alert("Cannot divide by 0");
    display.textContent = display.textContent.slice(0, -2);
    console.log(display.textContent);
    return;
  }
  const rounded = Math.round(result);
  display.textContent = rounded;
  numberA = rounded;
  numberB = 0;
  operator = "";
  result = rounded;
}
