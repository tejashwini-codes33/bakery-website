/* ==================================
   SWEET TREATS BAKERY
   COMPLETE JAVASCRIPT
================================== */


/* CUSTOMER REVIEWS */

function addReview() {

    let name = document.getElementById("customerName").value.trim();
    let rating = document.getElementById("rating").value;
    let review = document.getElementById("reviewText").value.trim();

    if (name === "" || review === "") {
        alert("Please enter your name and review!");
        return;
    }

    let reviewBox = document.createElement("div");
    reviewBox.className = "customer-review";

    let heading = document.createElement("h3");
    heading.textContent = name;

    let stars = document.createElement("p");
    stars.textContent = "⭐".repeat(Number(rating));

    let message = document.createElement("p");
    message.textContent = review;

    reviewBox.append(heading, stars, message);

    document.getElementById("reviewList").prepend(reviewBox);

    document.getElementById("customerName").value = "";
    document.getElementById("reviewText").value = "";

    alert("Thank you for your review!");
}


/* SHOPPING CART */

let cart = [];

function addToCart(name, price) {

    let existingItem = cart.find(item => item.name === name);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            name: name,
            price: price,
            quantity: 1
        });
    }

    displayCart();

    alert(name + " added to cart!");
}


/* DISPLAY CART */

function displayCart() {

    let cartItems = document.getElementById("cartItems");
    let totalElement = document.getElementById("total");
    let cartCount = document.getElementById("cartCount");

    cartItems.innerHTML = "";

    let total = 0;

    if (cart.length === 0) {
        cartItems.textContent = "Your cart is empty!";
    }

    cart.forEach((item, index) => {

        total += item.price * item.quantity;

        let div = document.createElement("div");
        div.className = "cart-item";

       let details = document.createElement("span");

details.textContent =
    item.name + " - ₹" + item.price;

let minusButton = document.createElement("button");
minusButton.textContent = "−";

minusButton.onclick = function () {
    if (item.quantity > 1) {
        item.quantity--;
        displayCart();
    }
};

let quantityText = document.createElement("span");
quantityText.textContent = " " + item.quantity + " ";

let plusButton = document.createElement("button");
plusButton.textContent = "+";

plusButton.onclick = function () {
    item.quantity++;
    displayCart();
};

let removeButton = document.createElement("button");
removeButton.textContent = "Remove";

removeButton.onclick = function () {
    removeFromCart(index);
};

div.append(
    details,
    minusButton,
    quantityText,
    plusButton,
    removeButton
);

        cartItems.appendChild(div);
    });

    totalElement.textContent = total;
    if (cartCount) {
        cartCount.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
    }
}


/* REMOVE ITEM */

function removeFromCart(index) {

    cart.splice(index, 1);

    displayCart();
}


/* CLEAR CART */

function clearCart() {

    cart = [];

    displayCart();
}

// Render the empty cart when the page first opens.
displayCart();
/* PLACE ORDER */

function placeOrder(event) {

    event.preventDefault();

    if (cart.length === 0) {
        alert("Your cart is empty! Please add some cakes.");
        return;
    }

    let name = document.getElementById("customerName").value;
    let phone = document.getElementById("customerPhone").value;
    let address = document.getElementById("customerAddress").value;

    let total = 0;

    cart.forEach(function(item) {
        total += item.price * item.quantity;
    });

    let message = document.getElementById("orderMessage");

    message.innerHTML =
        "🎉 Thank You, " + name + "!<br>" +
        "Your order has been placed successfully!<br>" +
        "Mobile: " + phone + "<br>" +
        "Delivery Address: " + address + "<br>" +
        "Total Amount: ₹" + total;

    message.style.color = "green";

    cart = [];
    displayCart();

    document.getElementById("checkoutForm").reset();
}
