console.log('Hello World!');
const quoteheading = document.querySelector(".quote_heading")
const quotetxt = document.querySelector(".quote_text")
const quoteauthor = document.querySelector(".quote_author")
const speechbtn = document.querySelector(".speechbtn")
const copybtn = document.querySelector(".copybtn")
const quotebtn = document.querySelector(".quotebtn")

const randomQuotes = [
  "Believe you can and you're halfway there.",
  "Every day is a second chance.",
  "Dream big. Start small. Act now.",
  "Do something today that your future self will thank you for.",
  "Your only limit is your mind.",
  "It always seems impossible until it's done.",
  "Don’t watch the clock; do what it does. Keep going.",
  "Push yourself, because no one else is going to do it for you.",
  "Success doesn’t come from what you do occasionally. It comes from what you do consistently.",
  "Great things never come from comfort zones.",
  "Stay focused and never give up.",
  "If it matters to you, you’ll find a way.",
  "Failure is not the opposite of success; it’s part of success.",
  "The only way to do great work is to love what you do.",
  "Start where you are. Use what you have. Do what you can.",
  "Discipline is doing what needs to be done, even if you don’t want to do it.",
  "Small steps every day lead to big results.",
  "Don’t be afraid to give up the good to go for the great.",
  "You don’t have to be great to start, but you have to start to be great.",
  "Doubt kills more dreams than failure ever will."
];
const quoteAuthors = [
  "Theodore Roosevelt",               
  "Unknown",
  "Robin Sharma",                        
  "Anonymous",  
  "Anonymous", 
  "Nelson Mandela",
  "Sam Levenson",
  "Unknown",                            
  "Marie Forleo", 
  "Unknown",
  "Anonymous",                          
  "Unknown", 
  "Arianna Huffington", 
  "Steve Jobs",  
  "Arthur Ashe",  
  "Unknown",     
  "Anonymous",   
  "John D. Rockefeller", 
  "Zig Ziglar", 
  "Suzy Kassem"   
];
const randomTextColors = [
  "#FF5733",
  "#33A1FF",
  "#28A745",
  "#FFC300",
  "#8E44AD",
  "#FF69B4",
  "#34495E",
  "#00CED1"
];

quotebtn.addEventListener('click', addQuote)
speechbtn.disabled = true
function addQuote() {
let randomQuotesGen = Math.floor(Math.random()* randomQuotes.length)
let randomTextGen = Math.floor(Math.random()* randomTextColors.length)

quotetxt.firstChild.textContent= randomQuotes[randomQuotesGen]
quotetxt.style.color = randomTextColors[randomTextGen]

quoteauthor.textContent= quoteAuthors[randomQuotesGen]
quoteauthor.style.color = randomTextColors[randomTextGen]

quoteheading.style.color = randomTextColors[randomTextGen]
speechbtn.disabled = false
}
speechbtn.addEventListener("click", () => {
    if (speechSynthesis.speaking) {
      speechSynthesis.cancel()
    }
    const utterance = new SpeechSynthesisUtterance(
      `${quotetxt.textContent} by ${quoteauthor.textContent}`
    );
    speechSynthesis.cancel()
    speechSynthesis.speak(utterance);
  
});
copybtn.addEventListener("click", () => {
  const textToCopy = `${quotetxt.textContent} — ${quoteauthor.textContent}`;
  navigator.clipboard.writeText(textToCopy)
    .then(() => {
      console.log("Copied to clipboard:", textToCopy);
      alert("Quote copied to clipboard!");
    })
    .catch(err => {
      console.error("Failed to copy text: ", err);
    });
});
