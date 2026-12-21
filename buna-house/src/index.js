const form = document.querySelector("#order");
  const message = document.querySelector("#message");

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const cups = Number(form.querySelector("#cups").value);
    const name = form.querySelector("#name").value.trim();
    const unit = cups === 1 ? "cup" : "cups";

    message.textContent = name
      ? `Thanks, ${name}! You chose ${cups} ${unit}. This is a demo, so no order was sent.`
      : "Please enter your first name.";
  });