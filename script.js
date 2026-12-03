const loginForm = document.getElementById("loginForm");
const passwordInput = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");
const message = document.getElementById("message");

// Show / Hide Password

togglePassword.addEventListener("click", function () {

    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        togglePassword.textContent = "Hide";
    } else {
        passwordInput.type = "password";
        togglePassword.textContent = "Show";
    }

});

// Login Form Validation

loginForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = passwordInput.value;

    message.style.color = "#dc3545";

    if (!email || !password) {
        message.textContent = "Please fill in all fields.";
        return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        message.textContent = "Please enter a valid email address.";
        return;
    }

    if (password.length < 6) {
        message.textContent = "Password must contain at least 6 characters.";
        return;
    }

    message.style.color = "#078c99";

    message.textContent =
        "Login form validated! Connect Firebase Authentication to sign in.";

});

// Forgot Password

document.getElementById("forgotPassword")
    .addEventListener("click", function (event) {

        event.preventDefault();

        message.style.color = "#078c99";
        message.textContent =
            "Password recovery will be available after authentication setup.";

    });
