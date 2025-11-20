document.addEventListener('DOMContentLoaded', () => {
  const generateBtn = document.getElementById('generate-btn');
  const quoteDisplay = document.getElementById('quote-display');

  //kumpulan notes/quotes
  const quotes = [
    "Allah selalu ada.",
    "Setiap hari adalah kesempatan baru untukmu.",
    "Kamu hidup karena kamu masih dibutuhin sama orang yang akan kamu bantuin nanti.",
    "Senyummu adalah cahaya bagi orang lain.",
    "Sabar itu indah, sambil nangis tapi.",
  ];

  function getRandomQuote() {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    return quotes[randomIndex];
  }

  quoteDisplay.textContent = getRandomQuote();

  generateBtn.addEventListener('click', () => {
    quoteDisplay.style.opacity = '0';
    setTimeout(() => {
      quoteDisplay.textContent = getRandomQuote();
      quoteDisplay.style.opacity = '1';
    }, 200);
  });
});