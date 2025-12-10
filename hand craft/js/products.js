// List of crafts/products
const crafts = [
  { name: "Clay Craft", image: "images/clay-craft.jpg", price: "₹600"},
  { name: "Thread Craft", image: "images/thread-craft.jpg", price: "₹400" },
  { name: "Paper Craft", image: "images/papercrafts.jpg", price: "₹300" },
  { name: "Wood Craft", image: "images/woodcraft.jpg", price: "₹850" }
];

const craftList = document.getElementById("craftList");

// Display all crafts dynamically
function displayCrafts(filteredCrafts) {
  craftList.innerHTML = "";
  filteredCrafts.forEach(craft => {
    const productHTML = `
      <div class="col-md-3 mb-4">
        <div class="card">
          <img src="${craft.image}" class="card-img-top" alt="${craft.name}">
          <div class="card-body text-center">
            <h5 class="card-title">${craft.name}</h5>
            <p class="card-text">Price: ${craft.price}</p>
            <button class="btn btn-success" onclick="showPayment('${craft.name}', '${craft.price}')">Buy</button>
          </div>
        </div>
      </div>
    `;
    craftList.innerHTML += productHTML;
  });
}

// Initially display all crafts
displayCrafts(crafts);

// Payment modal functions (reuse from previous products.html)
function showPayment(productName, price) {
    document.getElementById("productName").innerHTML = productName;
    document.getElementById("productPrice").innerHTML = price;

    document.getElementById("billItem").innerHTML = productName;
    document.getElementById("billPrice").innerHTML = price;

    let modal = new bootstrap.Modal(document.getElementById('paymentModal'));
    modal.show();
}

function submitUpi() {
    let ref = document.getElementById("upiId").value;
    if(ref.trim() === ""){
        alert("Please enter UPI Transaction ID!");
    } else {
        alert("Payment Verified!\nTransaction ID: " + ref);
    }
}

function codSelected() {
    alert("Cash on Delivery selected.\nYour order has been placed successfully!");
}
