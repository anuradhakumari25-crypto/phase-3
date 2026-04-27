
const quotes = [
"Believe in yourself",
"Never give up",
"Dream big and work hard",
"Stay positive and strong",
"Success is a journey, not a destination",
"Keep learning every day",
"Be stronger than your excuses",
"Small steps lead to big success",
"Focus on your goals",
"Hard work beats talent",
"Stay humble and work hard",
"You can do anything you set your mind to",
"Don’t stop until you’re proud",
"Mistakes help you grow",
"Be your own hero",
"Time is valuable, use it wisely",
"Push yourself every day",
"Great things take time",
"Keep going, you’re getting closer",
"Believe you can and you’re halfway there"
];

const button = document.querySelector('button');
const quote = document.querySelector('h1');

button.addEventListener('click', () => {
    const index = Math.floor(Math.random() * quotes.length);
    quote.textContent = quotes[index];
});
