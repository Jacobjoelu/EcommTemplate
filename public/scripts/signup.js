document.getElementById("signupForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("username").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const confirmPassword = document.getElementById("confirmPassword").value;
  const errorMessage = document.getElementById("errorMessage");
  const successMessage = document.getElementById("successMessage");

  errorMessage.classList.add("hidden");
  successMessage.classList.add("hidden");

  try {
    const res = await fetch("/api/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password, confirmPassword }),
    });

    const data = await res.json();

    if (res.ok) {
      successMessage.textContent = data.message;
      successMessage.classList.remove("hidden");
      setTimeout(() => (window.location.href = "login.html"), 1500);
    } else {
      errorMessage.textContent = data.message;
      errorMessage.classList.remove("hidden");
    }
  } catch {
    errorMessage.textContent = "Connection error.";
    errorMessage.classList.remove("hidden");
  }
});
