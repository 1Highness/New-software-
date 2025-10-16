// Mobile Menu Toggle
const menuIcon = document.getElementById("menu-icon");
const navLinks = document.querySelector(".nav-links");

menuIcon.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// Simple Form Submission Message
document.getElementById("registerForm").addEventListener("submit", function(e) {
  e.preventDefault();
  alert("Thank you for registering! We’ll contact you soon.");
  this.reset();
});