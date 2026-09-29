const input = document.querySelector(".input");
const buttons = document.querySelectorAll("button");

function handleInput(value) {
  if (value === "AC") {
    input.value = "";
    return;
  }
  if (value === "DEL") {
    input.value = input.value.slice(0, -1);
    return;
  }
  if (value === "=") {
    try {
      input.value = eval(input.value);
      return;
    } catch {
      input.value = "Error";
      return;
    }
  }

  let parts = input.value.split(/[\+\-\*\/]/);
  let currentNumber = parts[parts.length - 1];
  if (value === "." && currentNumber.includes(".")) return;

  let lastChar = input.value.slice(-1);
  if ("+-*/".includes(lastChar) && "+-*/".includes(value)) {
    input.value = input.value.slice(0, -1) + value;
    return;
  }
  input.value += value;
}
function buttonEffect(btn) {
  btn.style.opacity = "0.7";

  setTimeout(() => {
    btn.style.opacity = "1";
  }, 200);
}

buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    btn.style.opacity = "0.7";

    setTimeout(() => {
      btn.style.opacity = "1";
    }, 200);

    handleInput(btn.textContent);
  });
});

// this is for connecting the keyboard keys to the calculator 

document.addEventListener("keydown", (even) => {
  const key = even.key;

  const button = [...buttons].find((btn) => btn.textContent === key);

  if (button) {
    buttonEffect(button);
  }
  if (!isNaN(key)) handleInput(key);
  else if (key === ".") handleInput(".");
  else if (key === "+") handleInput("+");
  else if (key === "-") handleInput("-");
  else if (key === "*") handleInput("*");
  else if (key === "**") handleInput("**");
  else if (key === "/") handleInput("/");
  else if (key === "Enter") handleInput("=");
  else if (key === "Backspace") handleInput("DEL");
  else if (key === "Escape") handleInput("AC");
});
