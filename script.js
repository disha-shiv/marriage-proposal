const messages = [
    "Are you sure, my love?",
    "Think again, my angel ❤️",
    "Really? Break my heart? 💔",
    "I'll wait forever if I must...",
    "You are my everything 💖",
    "Say yes, and let's make memories together ✨",
    "I promise to cherish you always 💍",
    "Don't make me cry 😢",
    "One yes can change our lives forever...",
    "Just kidding! Say YES please 🥺❤️",
    "You're the missing piece to my heart 🧩❤️",
    "Every heartbeat whispers your name 💓",
    "Life without you? I can't imagine it 🌙",
    "You're my today and all of my tomorrows 💞",
    "My soul found its home in you 🕊️",
    "Please say yes... I need you 😔",
    "You light up my darkest days 🌟",
    "Say yes and let's write our love story 📖❤️",
    "I'm not perfect, but I promise to love you perfectly 💘",
    "Even silence feels beautiful with you 🫶"
];

let messageIndex = 0;

function handleNoClick() {
    const noButton = document.querySelector('.no-button');
    const yesButton = document.querySelector('.yes-button');
    noButton.textContent = messages[messageIndex];
    messageIndex = (messageIndex + 1) % messages.length;

    const currentSize = parseFloat(window.getComputedStyle(yesButton).fontSize);
    yesButton.style.fontSize = `${currentSize * 1.5}px`;
}

function handleYesClick() {
    // Trigger confetti explosion
    confetti({
        particleCount: 150,
        spread: 100,
        origin: { y: 0.6 }
    });

    // Optional: burst more confetti after a delay
    setTimeout(() => {
        confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 }
        });
    }, 500);

    // Delay redirect to yes_page.html so confetti can show
    setTimeout(() => {
        window.location.href = "yes_page.html";
    }, 1500);  // 1.5 seconds delay
}
