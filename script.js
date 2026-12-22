// LSH - Luiza's Style Haven

const whatsappNumber = "260776982136";

// Shopping cart
let cart = [];

// Open WhatsApp
function openWhatsApp(message) {
  const whatsappLink =
    `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

  window.open(whatsappLink, "_blank");
}

// Add product to cart
function addToCart(productName) {
  const existingProduct = cart.find(item => item.name === productName);

  if (existingProduct) {
    existingProduct.quantity++;
  } else {
    cart.push({
      name: productName,
      quantity: 1
    });
  }

  updateCart();
  showToast(`${productName} added to your bag!`);
}

// Remove product
function removeFromCart(index) {
  cart.splice(index, 1);
  updateCart();
}

// Update shopping bag
function updateCart() {
  const cartItems = document.getElementById("cart-items");
  const cartCount = document.getElementById("cart-count");

  if (!cartItems || !cartCount) return;

  cartItems.innerHTML = "";

  let totalQuantity = 0;

  cart.forEach((item, index) => {
    totalQuantity += item.quantity;

    const cartItem = document.createElement("div");
    cartItem.className = "cart-item";

    const name = document.createElement("span");
    name.textContent = `${item.name} × ${item.quantity}`;

    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.textContent = "Remove";

    removeButton.addEventListener("click", () => {
      removeFromCart(index);
    });

    cartItem.appendChild(name);
    cartItem.appendChild(removeButton);
    cartItems.appendChild(cartItem);
  });

  cartCount.textContent = totalQuantity;

  if (cart.length === 0) {
    cartItems.innerHTML =
      '<p class="empty-cart">Your bag is empty. Start exploring our collections.</p>';
  }
}

// Notification
function showToast(message) {
  const toast = document.getElementById("toast");

  if (!toast) {
    alert(message);
    return;
  }

  toast.textContent = message;
  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
}

// Add to bag buttons
document.querySelectorAll(".add-button").forEach(button => {
  button.addEventListener("click", () => {
    const productName = button.dataset.addToCart;

    if (productName) {
      addToCart(productName);
    }
  });
});

// Checkout via WhatsApp
const checkoutButton = document.getElementById("checkout-button");

if (checkoutButton) {
  checkoutButton.addEventListener("click", () => {
    if (cart.length === 0) {
      alert("Your shopping bag is empty!");
      return;
    }

    let message = "Hello LSH! I would like to place an order:\n\n";

    cart.forEach(item => {
      message += `- ${item.name} x ${item.quantity}\n`;
    });

    message +=
      "\nPlease confirm availability and share the prices and Mobile Money payment instructions. Thank you!";

    openWhatsApp(message);
  });
}

// Initialize
updateCart();
