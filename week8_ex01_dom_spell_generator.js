const generateButton = document.getElementById('generateButton');
const resetButton = document.getElementById('resetButton');
const spellArea = document.getElementById('spellArea');
const ingredientsList = document.getElementById('ingredientsList');
const ingredients = Array.from(ingredientsList.querySelectorAll('li')).map((li) => li.textContent.trim());

let countdownTimer = null;

const getRandomIngredient = () => {
  return ingredients[Math.floor(Math.random() * ingredients.length)];
};

const getRandomColor = () => {
  return `#${Math.floor(Math.random() * 0xffffff).toString(16).padStart(6, '0')}`;
};

const setSpellAreaDefault = () => {
  spellArea.textContent = 'Ready to cast a spell. Click Generate Spell!';
  spellArea.style.backgroundColor = '#1e293b';
};

const clearCountdown = () => {
  if (countdownTimer !== null) {
    clearInterval(countdownTimer);
    countdownTimer = null;
  }
};

const displaySpell = () => {
  const ingredient = getRandomIngredient();
  spellArea.textContent = `✨ Your magical spell is complete: ${ingredient}! ✨`;
  spellArea.style.backgroundColor = getRandomColor();
};

const startCountdown = () => {
  clearCountdown();
  let count = 3;
  spellArea.textContent = `Casting in ${count}...`;
  spellArea.style.backgroundColor = '#334155';

  countdownTimer = setInterval(() => {
    count -= 1;
    if (count > 0) {
      spellArea.textContent = `Casting in ${count}...`;
    } else {
      clearCountdown();
      displaySpell();
    }
  }, 1000);
};

generateButton.addEventListener('click', startCountdown);

resetButton.addEventListener('click', () => {
  clearCountdown();
  setSpellAreaDefault();
});

setSpellAreaDefault();
