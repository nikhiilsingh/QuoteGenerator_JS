// Array of quotes
const quotes = [
  { quote: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
  { quote: "Life is what happens when you're busy making other plans.", author: "John Lennon" },
  { quote: "You only live once, but if you do it right, once is enough.", author: "Mae West" },
  { quote: "The journey of a thousand miles begins with one step.", author: "Lao Tzu" },
  { quote: "In the end, we will remember not the words of our enemies, but the silence of our friends.", author: "Martin Luther King Jr." },
  { quote: "Strive not to be a success, but rather to be of value.", author: "Albert Einstein" },
  { quote: "The best time to plant a tree was 20 years ago. The second best time is now.", author: "Chinese Proverb" },
  { quote: "It is during our darkest moments that we must focus to see the light.", author: "Aristotle" }
];

// DOM elements
const quoteText = document.getElementById('quote');
const authorText = document.getElementById('author');
const newQuoteBtn = document.getElementById('new-quote');
const tweetBtn = document.getElementById('tweet-quote');

// Function to get random quote
function getRandomQuote() {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  return quotes[randomIndex];
}

// Function to set quote on page
function setQuote() {
  const { quote, author } = getRandomQuote();
  quoteText.textContent = `"${quote}"`;
  authorText.textContent = `– ${author}`;

  // Set tweet link
  const tweetText = `"${quote}" — ${author}`;
  tweetBtn.href = `https://twitter.com/intent/tweet?text=${encodeURIComponent(tweetText)}`;
}

// Initial quote on page load
setQuote();

// Event listeners
newQuoteBtn.addEventListener('click', setQuote);