// Grab the form
const form = document.getElementById("registrationForm");

// Task 2 - listen for submit and prevent page refresh
form.addEventListener("submit", function(event) {
  event.preventDefault();

  // Grab all input values
  let username = document.getElementById("username").value;
  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;
  let confirmPassword = document.getElementById("confirmPassword").value;

  // Grab all error divs
  let usernameError = document.getElementById("usernameError");
  let emailError = document.getElementById("emailError");
  let passwordError = document.getElementById("passwordError");
  let confirmPasswordError = document.getElementById("confirmPasswordError");
  let formMessage = document.getElementById("formMessage");

  // Task 3 - clear previous error messages first
  usernameError.textContent = "";
  emailError.textContent = "";
  passwordError.textContent = "";
  confirmPasswordError.textContent = "";
  formMessage.textContent = "";

  // Track if everything is valid
  let isValid = true;

  // Check username is not empty
  if (username === "") {
    usernameError.textContent = "Username cannot be empty";
    isValid = false;
  }

  // Check email is not empty and contains @
  if (email === "") {
    emailError.textContent = "Email cannot be empty";
    isValid = false;
  } else if (email.indexOf("@") === -1) {
    emailError.textContent = "Email must contain an @ symbol";
    isValid = false;
  }

  // Check password is not empty and at least 6 characters
  if (password === "") {
    passwordError.textContent = "Password cannot be empty";
    isValid = false;
  } else if (password.length < 6) {
    passwordError.textContent = "Password must be at least 6 characters";
    isValid = false;
  }

  // Check confirm password matches
  if (confirmPassword === "") {
    confirmPasswordError.textContent = "Please confirm your password";
    isValid = false;
  } else if (confirmPassword !== password) {
    confirmPasswordError.textContent = "Passwords do not match";
    isValid = false;
  }

  // Task 4 - if everything passed show success
  if (isValid) {
    formMessage.style.color = "green";
    formMessage.textContent = "Registration successful!";
    console.log("Username:", username);
    console.log("Email:", email);
  }
});