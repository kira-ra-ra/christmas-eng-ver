const target = new Date("December 25, 2026 00:00:00").getTime();
const box = document.querySelector("#countdown");
function updateCountdown() {
    const now = new Date().getTime();
    const difference = target - now;
    if (difference < 0) {
        box.innerHTML = "Merry Christmas!";
        return;
    }
    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((difference % (1000 * 60)) / 1000);
    box.innerHTML = `<div><b>${days}</b>days</div><div><b>${hours}</b>hours</div><div><b>${minutes}</b>minutes</div><div><b>${seconds}</b>seconds</div>`;
            
}
updateCountdown();
setInterval(updateCountdown, 1000);
  const wishes = [
                'May one big wish come true this year ✨',
                'Wishing you warmth, cocoa, and great movies 🍫',
                'May everything you create turn out beautifully 🎨',
                'Snow outside your window and peace in your heart ❄️',
                'New ideas and the courage to try them 🚀',
                'Happy vibes for every winter evening 🌟',
            ];
const wishDisplay = document.getElementById("wish");
const wishButton = document.getElementById("wishBtn");
wishButton.addEventListener("click", () => {
  const randomIndex = Math.floor(Math.random() * wishes.length);
  const randomWish = wishes[randomIndex];
  wishDisplay.textContent = randomWish;
});