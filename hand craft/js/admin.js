function handleAdminLogin(event) {
  event.preventDefault();
  const email = document.getElementById("adminEmail").value;
  const password = document.getElementById("adminPassword").value;

  if (email === "admin@example.com" && password === "admin123") {
    alert("Welcome, Admin!");
    window.location.href = "index.html";
  } else {
    alert("Invalid Admin credentials!");
  }
}