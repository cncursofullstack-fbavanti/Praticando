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

let displayValue = '0';
let firstOperand = null;
let operator = null;
let waitingForSecondOperand = false;

const show = () => {
  display.innerHTML = displayValue;
}

const inputDigit = (digit) => {
  if (waitingForSecondOperand) {
    displayValue = String(digit);
    waitingForSecondOperand = false;
  } else {
    displayValue = displayValue === '0' ? String(digit) : displayValue + digit;
  }
  show();
}

const inputDot = () => {
  if (waitingForSecondOperand) {
    displayValue = '0.';
    waitingForSecondOperand = false;
    show();
    return;
  }

  if (!displayValue.includes('.')) {
    displayValue += '.';
    show();
  }
}

const calculate = (first, second, op) => {
  switch (op) {
    case 'sum': return first + second;
    case 'subtraction': return first - second;
    case 'multiplication': return first * second;
    case 'division': return first / second;
    default: return second;
  }
}

const handleOperator = (nextOperator) => {
  const inputValue = parseFloat(displayValue);

  // Se já existe operador e está esperando segundo número, só troca o operador
  if (operator && waitingForSecondOperand) {
    operator = nextOperator;
    return;
  }

  if (firstOperand === null) {
    firstOperand = inputValue;
  } else if (operator) {
    const result = calculate(firstOperand, inputValue, operator);
    displayValue = String(result);
    firstOperand = result;
  }

  waitingForSecondOperand = true;
  operator = nextOperator;
  show();
}

const handleEquals = () => {
  const inputValue = parseFloat(displayValue);

  if (operator && firstOperand !== null) {
    const result = calculate(firstOperand, inputValue, operator);
    displayValue = String(result);
    firstOperand = null;
    operator = null;
    waitingForSecondOperand = true;
    show();
  }
}

const clearAll = () => {
  displayValue = '0';
  firstOperand = null;
  operator = null;
  waitingForSecondOperand = false;
  show();
}

// Inicializa
show();

// Numbers
b0.addEventListener('click', () => inputDigit('0'));
b1.addEventListener('click', () => inputDigit('1'));
b2.addEventListener('click', () => inputDigit('2'));
b3.addEventListener('click', () => inputDigit('3'));
b4.addEventListener('click', () => inputDigit('4'));
b5.addEventListener('click', () => inputDigit('5'));
b6.addEventListener('click', () => inputDigit('6'));
b7.addEventListener('click', () => inputDigit('7'));
b8.addEventListener('click', () => inputDigit('8'));
b9.addEventListener('click', () => inputDigit('9'));
bDot.addEventListener('click', inputDot);

// Clear
bC.addEventListener('click', clearAll);

// Operations
bSum.addEventListener('click', () => handleOperator('sum'));
bSubtraction.addEventListener('click', () => handleOperator('subtraction'));
bMultiplication.addEventListener('click', () => handleOperator('multiplication'));
bDivision.addEventListener('click', () => handleOperator('division'));

// Result
bResult.addEventListener('click', handleEquals);

// Mapeamento do teclado
document.addEventListener('keydown', (e) => {
  // Números
  if (e.key >= '0' && e.key <= '9') {
    inputDigit(e.key);
  }
  
  // Ponto/vírgula
  if (e.key === '.' || e.key === ',') {
    inputDot();
  }
  
  // Operações
  if (e.key === '+') {
    handleOperator('sum');
  }
  if (e.key === '-') {
    handleOperator('subtraction');
  }
  if (e.key === '*' || e.key === 'x' || e.key === 'X') {
    handleOperator('multiplication');
  }
  if (e.key === '/') {
    e.preventDefault(); // Evita busca do navegador
    handleOperator('division');
  }
  
  // Resultado
  if (e.key === 'Enter' || e.key === '=') {
    handleEquals();
  }
  
  // Limpar
  if (e.key === 'Escape' || e.key === 'c' || e.key === 'C') {
    clearAll();
  }
  
  // Backspace (apagar último dígito)
  if (e.key === 'Backspace') {
    if (displayValue.length > 1) {
      displayValue = displayValue.slice(0, -1);
    } else {
      displayValue = '0';
    }
    show();
  }
});