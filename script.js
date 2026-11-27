let count = 0;

const countDisplay = document.getElementById("count");
const addButton = document.getElementById("add-btn");

addButton.addEventListener("click", function () {
  count = count + 1;
  countDisplay.textContent = count;
});

const resetButton = document.getElementById("reset-btn");

resetButton.addEventListener("click", function () {
  count = 0;
  countDisplay.textContent = count;
});
