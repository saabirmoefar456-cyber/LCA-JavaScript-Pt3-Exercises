const generateButton = document.getElementById("generateButton");
const resetButton = document.getElementById("resetButton");
const spellArea = document.getElementById("spellArea");
const ingredientsList = document.getElementById("ingredientsList");

generateButton.addEventListener("click", function() {

  const items = ingredientsList.getElementsByTagName("li");
  const randomIndex = Math.floor(Math.random() * items.length);
  const chosenIngredient = items[randomIndex].textContent;

  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);
  spellArea.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;

  let count = 3;
  spellArea.textContent = count;

  const countdown = setInterval(function() {
    count--;
    if (count > 0) {
      spellArea.textContent = count;
    } else {
      clearInterval(countdown);
      spellArea.textContent = `Your spell ingredient is: ${chosenIngredient}!`;
    }
  }, 1000);
});

resetButton.addEventListener("click", function() {
  spellArea.textContent = "";
  spellArea.style.backgroundColor = "";
});