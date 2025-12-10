// Directly navigate to products page without login
document.getElementById("exploreBtn").addEventListener("click", function (e) {
  e.preventDefault();
  // If you want to enforce registration, uncomment the next lines
  // let isRegistered = localStorage.getItem("isRegistered");
  // if (!isRegistered) {
  //   window.location.href = "register.html"; 
  //   return;
  // }

  // Directly go to products page
  window.location.href = "products.html";
});
