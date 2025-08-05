// script.js
document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("fullname").value.trim();
  const email = document.getElementById("email").value.trim();
  const subject = document.getElementById("subject").value.trim();
  const message = document.getElementById("message").value.trim();
  const budget = document.getElementById("budget").value;
  const status = document.getElementById("form-status");

  // Reset status
  status.textContent = "";
  status.style.backgroundColor = "transparent";
  
  if (!name || !email || !subject || !message) {
    status.textContent = "Please fill in all required fields.";
    status.style.color = "#dc3545";
    status.style.backgroundColor = "#f8d7da";
    status.style.border = "1px solid #f5c6cb";
    return;
  }

  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!emailPattern.test(email)) {
    status.textContent = "Please enter a valid email address.";
    status.style.color = "#dc3545";
    status.style.backgroundColor = "#f8d7da";
    status.style.border = "1px solid #f5c6cb";
    return;
  }

  // Simulate form submission
  status.textContent = "Thank you! Your inquiry has been sent successfully. I'll contact you within 24 hours.";
  status.style.color = "#28a745";
  status.style.backgroundColor = "#d4edda";
  status.style.border = "1px solid #c3e6cb";
  
  // Prepare data for submission (in a real scenario, you would send this to a server)
  const formData = {
    name,
    email,
    subject,
    message,
    budget,
    timestamp: new Date().toISOString()
  };
  
  console.log("Form submission:", formData); // For demonstration
  
  // Reset form
  setTimeout(() => {
    this.reset();
  }, 3000);
});