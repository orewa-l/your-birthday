const correctBirthday = "06062005";
const passwordInput = document.getElementById("passwordInput");
const unlockButton = document.getElementById("unlockButton");
const reigniteButton = document.getElementById("reigniteButton");
const candleButtons = document.querySelectorAll(".candle");
const loginPage = document.getElementById("loginPage");
const mainPage = document.getElementById("mainPage");
const errorMessage = document.getElementById("errorMessage");

function showMainPage() {
  loginPage.classList.add("hidden");
  mainPage.classList.remove("hidden");
}

function showLoginPage() {
  mainPage.classList.add("hidden");
  loginPage.classList.remove("hidden");
  passwordInput.value = "";
  errorMessage.textContent = "";
  passwordInput.focus();
}

unlockButton.addEventListener("click", () => {
  const enteredPassword = passwordInput.value.trim();
  if (!enteredPassword) {
    errorMessage.textContent = "Please enter the birthday password.";
    return;
  }

  if (enteredPassword === correctBirthday) {
    showMainPage();
  } else {
    errorMessage.textContent = "That password doesn't match. Try the birthday in MMDDYYYY format.";
  }
});

candleButtons.forEach((candle) => {
  candle.addEventListener("click", () => {
    candle.classList.remove("lit");
  });
});

reigniteButton.addEventListener("click", () => {
  candleButtons.forEach((candle) => candle.classList.add("lit"));
});

passwordInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    unlockButton.click();
  }
});

window.addEventListener("DOMContentLoaded", () => {
  passwordInput.focus();
});
