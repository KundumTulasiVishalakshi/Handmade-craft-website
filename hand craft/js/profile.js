const profileData = JSON.parse(localStorage.getItem("profileData"));
if (!profileData) {
  window.location.href = "login.html";
} else {
  document.getElementById("displayName").textContent = profileData.name;
  document.getElementById("displayEmail").textContent = profileData.email;
}

function logout() {
  localStorage.removeItem("profileData");
  window.location.href = "index.html";
}