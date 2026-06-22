const loveForm = document.getElementById('loveForm');
const resultBox = document.getElementById('result');
const heart = document.getElementById('heart');

function generateLoveChance() {
  return Math.floor(Math.random() * 100) + 1;
}

loveForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const name1 = document.getElementById('name1').value;
  const name2 = document.getElementById('name2').value;

  if (!name1.trim() || !name2.trim()) {
    resultBox.textContent = 'Obě jména musí být vyplněná.';
    resultBox.className = 'result negative';
    heart.classList.remove('broken');
    return;
  }

  const chance = generateLoveChance(name1, name2);
  const isLove = chance > 50;

  heart.classList.toggle('broken', !isLove);
  resultBox.className = `result ${isLove ? 'positive' : 'negative'}`;
  resultBox.textContent = `${chance}%`;
});
