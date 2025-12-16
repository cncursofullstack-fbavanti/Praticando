// Declaring all app variables and constants to access the HTML items and logical
const display = document.querySelector('#display');
const b0 = document.querySelector('#b0');
const b1 = document.querySelector('#b1');
const b2 = document.querySelector('#b2');
const b3 = document.querySelector('#b3');
const b4 = document.querySelector('#b4');
const b5 = document.querySelector('#b5');
const b6 = document.querySelector('#b6');
const b7 = document.querySelector('#b7');
const b8 = document.querySelector('#b8');
const b9 = document.querySelector('#b9');
const bC = document.querySelector('#bC');
const bSum = document.querySelector('#bSum');
const bSubtraction = document.querySelector('#bSubtraction');
const bMultiplication = document.querySelector('#bMultiplication');
const bDivision = document.querySelector('#bDivision');
const bDot = document.querySelector('#bDot');
const bResult = document.querySelector('#bResult');

let result = 0;
let a = 0;
let b = 0;
let text = "0";
let operation = "";
let startOperation = false;
let dotClicked = false;
let newNumber = false;

// Generic function for all numbers clicking
const clickNumber = (number) => {
  if(newNumber){
    text = "0";
    newNumber = false;
  }
  show(concatenate(number));
}

const concatenate = (item) => {
  if(!dotClicked && item === "."){
    dotClicked = true;
  } else if(dotClicked && item === ".") {
    return;
  }

  if(text === "0"){
    text = item;
  } else {
    text += item;
  }
}

const show = () => {
  display.innerHTML = text;
}

const dealOperation = () => {
  if(!startOperation){
    a = parseInt(text);
    startOperation = true;
  } else {
    startOperation = false;
    b = parseInt(text);
  }
  
  if(a && b && operation === "sum") {
    result = a+b;
    showParcial();
  } else if(a && b && operation === "subtraction") {
    result = a-b;
    showParcial();
  } else if(a && b && operation === "multiplication") {
    result = a*b;
    showParcial();
  } else if(a && b && operation === "division") {
    result = a/b;
    showParcial();
  }

  newNumber = true;
}

const clickOperation = (op) => {
  operation = op;
  dealOperation();
}

const showParcial = () => {
  text = parseFloat(result);
  show()
  operation = "";
  a = result;
  b = 0;
  startOperation = true;
}

const showResult = () => {
  dealOperation();
  a = 0;
  b = 0;
  result = 0;
  newNumber = true;
  operation = "";
}

const clearResult = () => {
  text = "0";
  show(text);
  dotClicked = false;
}

const clearAll = () => {
  clearResult();
  operation = "";
  a = 0;
  b = 0;
  result = 0;
  newNumber = true;
}

const logging = () => {
  console.log(a)
  console.log(b)
  console.log(result)
  console.log(startOperation)
}

show(result);

// numbers
b0.addEventListener('click', () => { clickNumber('0'); });
b1.addEventListener('click', () => { clickNumber('1'); });
b2.addEventListener('click', () => { clickNumber('2'); });
b3.addEventListener('click', () => { clickNumber('3'); });
b4.addEventListener('click', () => { clickNumber('4'); });
b5.addEventListener('click', () => { clickNumber('5'); });
b6.addEventListener('click', () => { clickNumber('6'); });
b7.addEventListener('click', () => { clickNumber('7'); });
b8.addEventListener('click', () => { clickNumber('8'); });
b9.addEventListener('click', () => { clickNumber('9'); });
bDot.addEventListener('click', () => { clickNumber('.'); });

// clear
bC.addEventListener('click', () => { clearAll(); });

// operations
bSum.addEventListener('click', () => { clickOperation('sum'); });
bSubtraction.addEventListener('click', () => { clickOperation('subtraction'); });
bMultiplication.addEventListener('click', () => { clickOperation('multiplication'); });
bDivision.addEventListener('click', () => { clickOperation('division'); });

// result
bResult.addEventListener('click', () => { showResult(); });
