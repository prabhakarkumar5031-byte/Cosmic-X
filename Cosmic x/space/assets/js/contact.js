document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactForm");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("contactName");
    const email = document.getElementById("contactEmail");
    const message = document.getElementById("contactMessage");

    const nameErr = document.getElementById("contactNameError");
    const emailErr = document.getElementById("contactEmailError");
    const msgErr = document.getElementById("contactMessageError");
    const success = document.getElementById("contactSuccess");

    nameErr.textContent = "";
    emailErr.textContent = "";
    msgErr.textContent = "";
    success.textContent = "";

    let hasError = false;

    if (!name.value.trim()) {
      nameErr.textContent = "Name is required.";
      hasError = true;
    }
    const emailVal = email.value.trim();
    if (!emailVal) {
      emailErr.textContent = "Email is required.";
      hasError = true;
    } else if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(emailVal)) {
      emailErr.textContent = "Enter a valid email.";
      hasError = true;
    }

    if (!message.value.trim()) {
      msgErr.textContent = "Message cannot be empty.";
      hasError = true;
    }

    if (hasError) return;

    success.textContent = "Message sent (simulation). Thanks for reaching out!";
    form.reset();
  });
});
