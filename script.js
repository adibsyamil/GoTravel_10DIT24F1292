// ===============================
// LOGIN VALIDATION
// ===============================
function loginValidation() {
  event.preventDefault();

  let username = document.getElementById("username").value.trim();
  let password = document.getElementById("password").value.trim();

  if (username === "" || password === "") {
    alert("Please fill in all fields!");
    return false;
  }

  // Simple login success
  alert("Login Successful!");
  window.location.href = "home.html";
  return false;
}


// ===============================
// AUTO ACTIVE NAVBAR
// ===============================
document.addEventListener("DOMContentLoaded", function () {
  let currentPage = window.location.pathname.split("/").pop();

  let navLinks = document.querySelectorAll(".nav-link");

  navLinks.forEach(link => {
    let linkPage = link.getAttribute("href");

    if (linkPage === currentPage) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });
});


// ===============================
// TOOLTIP INITIALIZATION (Gallery)
// ===============================
document.addEventListener("DOMContentLoaded", function () {
  let tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));

  tooltipTriggerList.map(function (tooltipTriggerEl) {
    return new bootstrap.Tooltip(tooltipTriggerEl);
  });
});


// ===============================
// RANGE SLIDER DISPLAY
// ===============================
function updateRangeValue(value) {
  let display = document.getElementById("rangeValue");
  if (display) {
    display.innerText = value;
  }
}


// ===============================
// BOOKING FORM VALIDATION
// ===============================
function validateBooking() {
  event.preventDefault();

  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let gender = document.querySelector('input[name="gender"]:checked');

  // Check empty fields
  if (name === "" || email === "" || !gender) {
    alert("Please complete all required fields!");
    return false;
  }

  // Email format validation
  let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!email.match(emailPattern)) {
    alert("Please enter a valid email address!");
    return false;
  }

  // Success
  alert("Booking Successful! 🎉");
  return false;
}