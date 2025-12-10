// Form Submit Alert
document.getElementById("messageForm").addEventListener("submit", function(event) {
    event.preventDefault();

    alert("Thank you! Your message has been received. We will contact you soon.");

    // Clear the inputs
    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
    document.getElementById("message").value = "";
});
