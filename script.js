
// Store selected burgers
let cart = [];

// Add burger to cart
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

    updateCart();
    alert(name + " added to cart!");
}

// Update cart details
function updateCart() {

    let cartItems = document.getElementById("cart-items");
    let cartCount = document.getElementById("cart-count");
    let cartTotal = document.getElementById("cart-total");

    let total = 0;
    let count = 0;

    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty.</p>";
    }

    cart.forEach((item, index) => {

        total += item.price * item.quantity;
        count += item.quantity;

        cartItems.innerHTML += `
            <div class="cart-item">

                <div>
                    <strong>${item.name}</strong>
                    <p>₹${item.price} × ${item.quantity}</p>
                </div>

                <div class="quantity-controls">

                    <button onclick="updateQuantity(${index}, -1)">−</button>

                    <span>${item.quantity}</span>

                    <button onclick="updateQuantity(${index}, 1)">+</button>

                </div>

            </div>
        `;
    });

    cartCount.innerText = count;
    cartTotal.innerText = total;
}

// Increase or decrease burger quantity
function updateQuantity(index, change) {

    cart[index].quantity += change;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    updateCart();
}

// Remove burger from cart
function removeItem(index) {

    cart.splice(index, 1);
    updateCart();
}

// Open and close cart
function toggleCart() {

    document.getElementById("cart-panel")
        .classList.toggle("active");
}

// Checkout
function checkout() {

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    alert("Thank you! Your order total is ₹" +
        document.getElementById("cart-total").innerText);

    cart = [];

    updateCart();
    toggleCart();
}

// Contact form
function sendMessage(event) {

    event.preventDefault();

    let name = document.getElementById("customer-name").value;

    alert("Thank you " + name + "! Your message has been received.");

    event.target.reset();
}
