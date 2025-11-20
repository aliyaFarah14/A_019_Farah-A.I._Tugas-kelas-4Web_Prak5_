let secretNumber = Math.floor(Math.random() * 20) + 1; 
let attemptsLeft = 10;

const guessInput = document.getElementById('guess-input');
const guessBtn = document.getElementById('guess-btn');
const messageEl = document.getElementById('message');
const attemptsCountEl = document.getElementById('attempts-count');

guessBtn.addEventListener('click', handleGuess);

guessInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') handleGuess();
});

function handleGuess() {
  const userGuess = parseInt(guessInput.value);

  if (isNaN(userGuess) || userGuess < 1 || userGuess > 20) {
    messageEl.textContent = 'Masukkan angka antara 1 dan 20!';
    messageEl.style.color = '#e55e355f';
    return;
  }

  attemptsLeft--;
  attemptsCountEl.textContent = attemptsLeft;

  // mengecek tebakan
  if (userGuess === secretNumber) {
    messageEl.textContent = '🎉 Selamat! Tebakan Anda benar!';
    messageEl.style.color = '#8b8b5cff';
    guessInput.disabled = true;
    guessBtn.disabled = true;
  } else if (attemptsLeft === 0) {
    messageEl.textContent = `Game over! Angka yang benar adalah ${secretNumber}.`;
    messageEl.style.color = '#8b8b5cff';
    guessInput.disabled = true;
    guessBtn.disabled = true;
  } else if (userGuess < secretNumber) {
    messageEl.textContent = 'Masih kurang, coba angka yang lebih gede!';
    messageEl.style.color = '#e5bd1e86';
  } else {
    messageEl.textContent = 'Terlalu tinggi! Coba angka yang lebih kecil.';
    messageEl.style.color = '#e5bd1e86';
  }

  guessInput.value = '';
  guessInput.focus();
}