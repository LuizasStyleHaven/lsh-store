// LSH - Luiza's Style Haven

const whatsappNumber = "260776982136";

// Shopping cart
let cart = [];

// Open WhatsApp with a message
function openWhatsApp(message) {
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
  window.open(whatsappLink, "_blank");
}

// Add product to cart
function addToCart(productName) {
  const existingProduct = cart.find(function (item) {
    return item.name === productName;
  });

  if (existingProduct) {
    existingProduct.quantity++;
  } else {
    cart.push({
      name: productName,
      quantity: 1
    });
  }

  updateCart();
}

// Remove product from cart
function removeFromCart(index) {
  cart.splice(index, 1);
  updateCart();
}

// Display cart items
function updateCart() {
  const cartItems = document.getElementById("cart-items");
  const cartCount = document.getElementById("cart-count");

  if (!cartItems || !cartCount) return;

  cartItems.innerHTML = "";

  let totalQuantity = 0;

  cart.forEach(function (item, index) {
    totalQuantity += item.quantity;

    const cartItem = document.createElement("div");
    cartItem.className = "cart-item";

    const nameSpan = document.createElement("span");
    nameSpan.textContent = `${item.name} × ${item.quantity}`;

    const removeButton = document.createElement("button");
    removeButton.textContent = "Remove";
    removeButton.type = "button";
    removeButton.addEventListener("click", function () {
      removeFromCart(index);
    });

    cartItem.appendChild(nameSpan);
    cartItem.appendChild(removeButton);
    cartItems.appendChild(cartItem);
  });

  cartCount.textContent = totalQuantity;

  if (cart.length === 0) {
    cartItems.textContent = "Your cart is empty.";
  }
}

// Add to Cart buttons
document.querySelectorAll(".add-to-cart-button").forEach(function (button) {
  button.addEventListener("click", function () {
    const productName = button.dataset.product;

    if (productName) {
      addToCart(productName);
      alert(`${productName} added to your cart!`);
    }
  });
});

// Checkout via WhatsApp
const checkoutButton = document.getElementById("checkout-button");

if (checkoutButton) {
  checkoutButton.addEventListener("click", function () {
    if (cart.length === 0) {
      alert("Your cart is empty. Please add a product first.");
      return;
    }

    let message = "Hello LSH! I would like to place an order:\n\n";

    cart.forEach(function (item) {
      message += `- ${item.name} x ${item.quantity}\n`;
    });

    message += "\nPlease confirm product availability and share the prices and Mobile Money payment instructions. Thank you!";

    openWhatsApp(message);
  });
}

// Quick WhatsApp enquiries
document.querySelectorAll(".order-button").forEach(function (button) {
  button.addEventListener("click", function () {
    const product = button.dataset.product;

    if (!product) return;

    const message = `Hello LSH! I am interested in: ${product}. Please provide more information, availability and the price.`;

    openWhatsApp(message);
  });
});

// Initialize cart
updateCart();
