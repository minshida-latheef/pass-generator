const outputEl = document.getElementById("password-output");
const lengthSlider = document.getElementById("length-slider");
const lengthVal = document.getElementById("length-val");
const copyBtn = document.getElementById("copy-btn");
const generateBtn = document.getElementById("generate-btn");

const uppercaseEl = document.getElementById("uppercase");
const lowercaseEl = document.getElementById("lowercase");
const numbersEl = document.getElementById("numbers");
const symbolsEl = document.getElementById("symbols");

const charSets = {
  uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  lowercase: "abcdefghijklmnopqrstuvwxyz",
  numbers: "0123456789",
  symbols: "!@#$%^&*()_+-=[]{}|;:,.<>?"
};

function generatePassword() {
  let pool = "";
  if (uppercaseEl.checked) pool += charSets.uppercase;
  if (lowercaseEl.checked) pool += charSets.lowercase;
  if (numbersEl.checked) pool += charSets.numbers;
  if (symbolsEl.checked) pool += charSets.symbols;

  if (!pool) {
    outputEl.value = "Select at least one option";
    return;
  }

  const length = Number(lengthSlider.value);
  let password = "";
  const array = new Uint32Array(length);
  crypto.getRandomValues(array);

  for (let i = 0; i < length; i++) {
    password += pool[array[i] % pool.length];
  }

  outputEl.value = password;
}

lengthSlider.addEventListener("input", () => {
  lengthVal.textContent = lengthSlider.value;
  generatePassword();
});

copyBtn.addEventListener("click", () => {
  navigator.clipboard.writeText(outputEl.value);
  copyBtn.textContent = "Copied!";
  setTimeout(() => (copyBtn.textContent = "Copy"), 1500);
});

generateBtn.addEventListener("click", generatePassword);

// Generate an initial password on load
generatePassword();
