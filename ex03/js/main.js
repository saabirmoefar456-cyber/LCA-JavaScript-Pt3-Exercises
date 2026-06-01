// =============================================
// PART 1 - LOGIN PAGE
// =============================================

function validateLogin() {
  // Grab what the user typed into the username and password fields
  let username = document.getElementById("uname").value;
  let password = document.getElementById("pwd").value;

  // Check if they match the correct credentials
  if (username === "admin" && password === "password123") {
    // Correct - send them to the home page
    window.location.href = "index.html";
  } else {
    // Wrong - show the error modal
    console.log("Invalid credentials");
    document.querySelector(".modal").style.display = "block";
  }

  // Stop the form from refreshing the page
  return false;
}


function dismissModal() {
  // Hide the modal when TRY AGAIN is clicked
  document.querySelector(".modal").style.display = "none";
}


// =============================================
// PART 2 - HOME PAGE NAVIGATION TOGGLE
// =============================================

function toggleNav() {
  let sidebar = document.querySelector(".nav-sidebar");

  // If sidebar is currently open, close it. If closed, open it.
  if (sidebar.style.width === "250px") {
    sidebar.style.width = "0px";
    sidebar.style.overflow = "hidden";
  } else {
    sidebar.style.width = "250px";
    sidebar.style.overflow = "visible";
  }
}