const num1Input = document.getElementById("num1");
const num2Input = document.getElementById("num2");
const resultBox = document.getElementById("result");

const addBtn = document.getElementById("btn-add");
const subBtn = document.getElementById("btn-sub");
const mulBtn = document.getElementById("btn-mul");
const divBtn = document.getElementById("btn-div");

// Separate functions for each calculation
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
  if (b === 0) {
    return null; // Division by zero is not allowed
  }
  return a / b;
}

function formatNumber(value) {
  return Number.isInteger(value) ? value : parseFloat(value.toFixed(4));
}

function displayMessage(message, isError = false) {
  resultBox.textContent = message;
  if (isError) {
    resultBox.classList.add("error");
  } else {
    resultBox.classList.remove("error");
  }
}

function getInputs() {
  const a = parseFloat(num1Input.value);
  const b = parseFloat(num2Input.value);

  if (Number.isNaN(a) || Number.isNaN(b)) {
    displayMessage("Please enter both numbers.", true);
    return null;
  }
  return { a, b };
}

// Event listeners for button clicks
addBtn.addEventListener("click", function () {
  const values = getInputs();
  if (!values) return;
  const answer = add(values.a, values.b);
  displayMessage(`Result: ${values.a} + ${values.b} = ${formatNumber(answer)}`);
});

subBtn.addEventListener("click", function () {
  const values = getInputs();
  if (!values) return;
  const answer = subtract(values.a, values.b);
  displayMessage(`Result: ${values.a} − ${values.b} = ${formatNumber(answer)}`);
});

mulBtn.addEventListener("click", function () {
  const values = getInputs();
  if (!values) return;
  const answer = multiply(values.a, values.b);
  displayMessage(`Result: ${values.a} × ${values.b} = ${formatNumber(answer)}`);
});

divBtn.addEventListener("click", function () {
  const values = getInputs();
  if (!values) return;
  const answer = divide(values.a, values.b);

  if (answer === null) {
    displayMessage("Error: Cannot divide by zero.", true);
    return;
  }
  displayMessage(`Result: ${values.a} ÷ ${values.b} = ${formatNumber(answer)}`);
});