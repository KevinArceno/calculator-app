const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");

let currentValue = "0";
let previousValue = null;
let operator = null;
let shouldResetDisplay = false;

/* Update display */
function updateDisplay() {
  display.value = currentValue;
}

/* Clear calculator */
function clearAll() {
  currentValue = "0";
  previousValue = null;
  operator = null;
  shouldResetDisplay = false;
  updateDisplay();
}

/* Delete last digit */
function deleteLast() {
  if (currentValue.length === 1) {
    currentValue = "0";
  } else {
    currentValue = currentValue.slice(0, -1);
  }
  updateDisplay();
}

/* Append number */
function appendNumber(number) {
  if (currentValue === "0" || shouldResetDisplay) {
    currentValue = number;
    shouldResetDisplay = false;
  } else {
    currentValue += number;
  }
  updateDisplay();
}

/* Append decimal */
function appendDecimal() {
  if (shouldResetDisplay) {
    currentValue = "0.";
    shouldResetDisplay = false;
    updateDisplay();
    return;
  }

  if (!currentValue.includes(".")) {
    currentValue += ".";
    updateDisplay();
  }
}

/* Choose operator */
function chooseOperator(op) {
  if (operator !== null) calculate();

  previousValue = currentValue;
  operator = op;
  shouldResetDisplay = true;
}

/* Perform calculation */
function calculate() {
  if (operator === null || shouldResetDisplay) return;

  const prev = parseFloat(previousValue);
  const current = parseFloat(currentValue);
  let result;

  if (operator === "/" && current === 0) {
    currentValue = "Error";
    operator = null;
    previousValue = null;
    updateDisplay();
    return;
  }

  switch (operator) {
    case "+":
      result = prev + current;
      break;
    case "-":
      result = prev - current;
      break;
    case "*":
      result = prev * current;
      break;
    case "/":
      result = prev / current;
      break;
    default:
      return;
  }

  currentValue = result.toString();
  operator = null;
  previousValue = null;
  shouldResetDisplay = true;
  updateDisplay();
}

/* Button events */
buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const action = button.dataset.action;
    const operatorValue = button.dataset.operator;
    const buttonText = button.textContent;

    if (button.classList.contains("number")) {
      appendNumber(buttonText);
    }

    if (button.classList.contains("decimal")) {
      appendDecimal();
    }

    if (operatorValue) {
      chooseOperator(operatorValue);
    }

    if (action === "equals") {
      calculate();
    }

    if (action === "clear") {
      clearAll();
    }

    if (action === "delete") {
      deleteLast();
    }
  });
});

/* Initialize */
updateDisplay();

/* Keyboard support */
document.addEventListener("keydown", (event) => {
  const key = event.key;

  // Numbers
  if (!isNaN(key)) {
    appendNumber(key);
    return;
  }

  // Operators
  if (key === "+" || key === "-" || key === "*" || key === "/") {
    chooseOperator(key);
    return;
  }

  // Decimal
  if (key === ".") {
    appendDecimal();
    return;
  }

  // Enter or =
  if (key === "Enter" || key === "=") {
    event.preventDefault();
    calculate();
    return;
  }

  // Backspace
  if (key === "Backspace") {
    deleteLast();
    return;
  }

  // Escape (Clear)
  if (key === "Escape") {
    clearAll();
  }
});
