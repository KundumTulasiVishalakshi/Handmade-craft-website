document.getElementById("registerForm").addEventListener("submit", function(e){
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  const confirmPassword = document.getElementById("confirmPassword").value.trim();

  // Password confirmation check
  if(password !== confirmPassword){
    alert("Passwords do not match!");
    return;
  }

  // Get users from localStorage
  let users = JSON.parse(localStorage.getItem("users") || "[]");

  // Check if email already exists
  if(users.find(u => u.email === email)){
    alert("Email already registered!");
    return;
  }

  // Add new user to localStorage
  users.push({name, email, password});
  localStorage.setItem("users", JSON.stringify(users));

  alert("Registered successfully!");
  
  // Redirect to products page instead of login
  window.location.href = "products.html";
});
