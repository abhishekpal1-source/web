const firstInput = document.getElementById("num1");
const secondInput = document.getElementById("num2");
const result = document.getElementById("result");

function calculate(operation) {
  const a = Number(firstInput.value);
  const b = Number(secondInput.value);

  if (firstInput.value.trim() === "" || secondInput.value.trim() === "") {
    result.textContent = "Enter both numbers";
    return;
  }

  let answer;
  if (operation === "add") answer = a + b;
  if (operation === "subtract") answer = a - b;
  if (operation === "multiply") answer = a * b;
  if (operation === "divide") {
    if (b === 0) {
      result.textContent = "Cannot divide by zero";
      return;
    }
    answer = a / b;
  }
  result.textContent = Number.isFinite(answer) ? answer : "Invalid result";
}

document.querySelectorAll("[data-op]").forEach((button) => {
  button.addEventListener("click", () => calculate(button.dataset.op));
});

document.getElementById("clear").addEventListener("click", () => {
  firstInput.value = "";
  secondInput.value = "";
  result.textContent = "—";
});
