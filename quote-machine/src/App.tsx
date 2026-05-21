import { useState, useEffect } from "react";
import "./App.css";

const quotes = [
  {
    text: "Believe in yourself.",
    author: "Rozy",
    bgColor: "#ff6b6b",
    cardColor: "#ffffff",
    textColor: "#111111",
    buttonColor: "#f75858",
  },
  {
    text: "Stay hungry, stay foolish.",
    author: "Steve Jobs",
    bgColor: "#0f172a",
    cardColor: "#ffffff",
    textColor: "#0f172a",
    buttonColor: "#2976f2",
  },
  {
    text: "A person who never made a mistake never tried anything new.",
    author: "Albert Einstein",
    bgColor: "#1f2937",
    cardColor: "#f9fafb",
    textColor: "#111827",
    buttonColor: "#10b981",
  },
  {
    text: "Dream big and dare to fail.",
    author: "Norman Vaughan",
    bgColor: "#4c1d95",
    cardColor: "#ffffff",
    textColor: "#2e1065",
    buttonColor: "#a855f7",
  },
  {
    text: "Success is not final.",
    author: "Winston Churchill",
    bgColor: "#7c2d12",
    cardColor: "#fff7ed",
    textColor: "#7c2d12",
    buttonColor: "#f97316",
  },
  {
    text: "Push yourself every day.",
    author: "Anonymous",
    bgColor: "#064e3b",
    cardColor: "#ecfdf5",
    textColor: "#065f46",
    buttonColor: "#22c55e",
  },
  {
    text: "Consistency beats talent.",
    author: "Roseline",
    bgColor: "#3f3f46",
    cardColor: "#fafafa",
    textColor: "#18181b",
    buttonColor: "#e11d48",
  },
  {
    text: "Education costs money. So does ignorance.",
    author: "Sir Claus Moser",
    bgColor: "#134e4a",
    cardColor: "#f0fdfa",
    textColor: "#115e59",
    buttonColor: "#14b8a6",
  },
  {
    text: "I’ve missed 9000 shots. And that is why I succeed.",
    author: "Michael Jordan",
    bgColor: "#581c87",
    cardColor: "#faf5ff",
    textColor: "#6b21a8",
    buttonColor: "#c084fc",
  },
];

export default function App() {
  const [quote, setQuote] = useState(quotes[0]);

  useEffect(() => {
    document.body.style.backgroundColor = quote.bgColor;
  }, [quote]);

  function getNewQuote() {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    setQuote(quotes[randomIndex]);
  }

  const tweetURL =
    "https://twitter.com/intent/tweet?text=" +
    encodeURIComponent(`"${quote.text}" - ${quote.author}`);

  return (
    <div className="app-container">
      <div
        id="quote-box"
        style={{
          backgroundColor: quote.cardColor,
          color: quote.textColor,
        }}
      >
        <p id="text">“{quote.text}”</p>

        <p id="author">- {quote.author}</p>

        <div className="bottom-row">
          <div id="tweet-div">
            <a
              id="tweet-quote"
              href={tweetURL}
              target="_blank"
              rel="noreferrer"
              className="icon-box"
              style={{ backgroundColor: quote.buttonColor }}
            >
              🐦
            </a>

            <a
              href="#"
              className="icon-box"
              style={{ backgroundColor: quote.buttonColor }}
            >
              ✖
            </a>
          </div>

          <button
            id="new-quote"
            onClick={getNewQuote}
            style={{ backgroundColor: quote.buttonColor }}
          >
            New Quote
          </button>
        </div>
      </div>

      <p className="creator-name">by Roseline ✨</p>
    </div>
  );
}
