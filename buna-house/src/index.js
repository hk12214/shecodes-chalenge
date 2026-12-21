const root = document.documentElement;
const themeButton = document.querySelector("#theme");
const form = document.querySelector("#order");
const message = document.querySelector("#message");

// Start with the device's theme
const prefersDark = matchMedia("(prefers-color-scheme: dark)").matches;
root.dataset.theme = prefersDark ? "dark" : "light";

themeButton.addEventListener("click", () => {
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const cups = Number(document.querySelector("#cups").value);
  const name = document.querySelector("#name").value.trim();
  const unit = cups === 1 ? "cup" : "cups";

  message.textContent = name
    ? `Thanks, ${name}! You chose ${cups} ${unit}. This is a demo, so no order was sent.`
    : "Please enter your first name.";
});
