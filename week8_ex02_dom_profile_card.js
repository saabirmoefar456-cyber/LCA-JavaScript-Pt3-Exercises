// Grab all elements
const profileCard = document.getElementById("profileCard");
const profileName = document.getElementById("profileName");
const profileRole = document.getElementById("profileRole");
const profileImage = document.getElementById("profileImage");

const updateNameBtn = document.getElementById("updateNameBtn");
const updateRoleBtn = document.getElementById("updateRoleBtn");
const toggleStatusBtn = document.getElementById("toggleStatusBtn");
const changeImageBtn = document.getElementById("changeImageBtn");


// Task 2 - Update Name
updateNameBtn.addEventListener("click", function() {
  let newName = prompt("Enter a new name:");
  if (newName !== null && newName !== "") {
    profileName.textContent = newName;
  }
});


// Task 2 - Update Role
updateRoleBtn.addEventListener("click", function() {
  let newRole = prompt("Enter a new role:");
  if (newRole !== null && newRole !== "") {
    profileRole.textContent = newRole;
  }
});


// Task 3 - Toggle Active Status
toggleStatusBtn.addEventListener("click", function() {
  profileCard.classList.toggle("active-status");
});


// Task 4 - Change Image (Bonus)
changeImageBtn.addEventListener("click", function() {
  let newImage = prompt("Enter a new image URL:");
  if (newImage !== null && newImage !== "") {
    profileImage.setAttribute("src", newImage);
  }
});