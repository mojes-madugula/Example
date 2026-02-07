const countdownEl = document.getElementById("countdown");
const form = document.querySelector("[data-form]");

const eventDate = new Date("2026-02-14T00:00:00-05:00");

const updateCountdown = () => {
  if (!countdownEl) return;
  const now = new Date();
  const diff = eventDate - now;

  if (diff <= 0) {
    countdownEl.textContent = "It's Valentine's Day!";
    return;
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  countdownEl.textContent = `${days}d ${hours}h ${minutes}m remaining`;
};

if (countdownEl) {
  updateCountdown();
  setInterval(updateCountdown, 60000);
}

if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const status = form.querySelector(".form__status");
    if (!status) return;
    status.textContent = "Thanks for sharing the love! Your message is on its way.";
    form.reset();
  });
}
