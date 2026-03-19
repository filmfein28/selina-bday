function showMessage() {
    const messages = [
        "Top Scorer 🥶",
        "Coldest Player 🥶",
        "Happy Birthday Selina!🎉",
        "Best Wishes!🎂"
    ];

    const random = messages[Math.floor(Math.random() * messages.length)];
    document.getElementById("message").innerText = random;

    confetti({
        particleCount: 200,
        spread: 120,
        startVelocity: 40,
        origin: { y: 0.6 }
    });
}