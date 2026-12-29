// ============================
// HAMBURGER MENU

const menuIcon = document.getElementById("menu");
const navMenu = document.querySelector(".nav-menu");

if (menuIcon && navMenu) {
  menuIcon.addEventListener("click", function () {
    navMenu.classList.toggle("active");
  });
}

const siteRoot = document.currentScript
  ? new URL("../../", document.currentScript.src)
  : new URL("./", document.baseURI);

function getPageUrl(path) {
  return new URL(path, siteRoot).href;
}

function getCart() {
  const storedCart = localStorage.getItem("cart");
  if (!storedCart) return [];

  try {
    const cart = JSON.parse(storedCart);
    return Array.isArray(cart) ? cart : [];
  } catch (error) {
    console.warn("Invalid saved cart data was removed.", error);
    localStorage.removeItem("cart");
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
}

// ============================
// ADD TO CART
// ============================

function addToCart(name, price, image) {
  const cart = getCart();

  const existing = cart.find((item) => item.name === name);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({
      name: name,
      price: price,
      image: new URL(image, document.baseURI).href,
      quantity: 1,
    });
  }

  saveCart(cart);

  alert("Item added to cart");
}

// Attach click event to all add buttons
document.addEventListener("DOMContentLoaded", function () {
  const buttons = document.querySelectorAll(".add-to-cart");

  buttons.forEach((btn) => {
    btn.addEventListener("click", function () {
      const name = this.dataset.name;
      const price = parseInt(this.dataset.price);
      const image = this.dataset.image;

      addToCart(name, price, image);
    });
  });

  loadCart();
});

// ============================
// LOAD CART ITEMS
// ============================

function loadCart() {
  const container = document.getElementById("cart-container");
  if (!container) return;

  const cart = getCart();

  container.innerHTML = "";

  cart.forEach((item, index) => {
    container.innerHTML += `
            <div class="cart-section">
    <div class="cart-image">
        <img src="${item.image}" alt="${item.name}">
    </div>

            <div class="cart-content">

                <div class="cart-text">
                    <h3>${item.name}</h3>
                    <p>Plate</p>
                </div>

                <div class="cart-number">
                   <button type="button" aria-label="Decrease ${item.name} quantity" onclick="decreaseQty(${index})"><i class="fa-solid fa-minus"></i></button>
                    <p>${item.quantity}</p>
                    <button type="button" aria-label="Increase ${item.name} quantity" onclick="increaseQty(${index})"><i class="fa-solid fa-plus"></i></button>
                </div>

                <div class="cart-price">
                    <p>N${item.price * item.quantity}</p>
                    <button type="button" aria-label="Remove ${item.name}" onclick="removeItem(${index})"><i class="fa-solid fa-trash"></i></button>
                </div>

            </div>
        </div>
        `;
  });

  if (cart.length > 0) {
    container.innerHTML += `
    <a class="checkout-btn" href="${getPageUrl("pages/order-summary.html")}">Checkout</a>`;
  }
}

// ============================
// INCREASE QUANTITY
// ============================

function increaseQty(index) {
  const cart = getCart();

  if (!cart[index]) return;

  cart[index].quantity += 1;

  saveCart(cart);
  loadCart();
}

// ============================
// DECREASE QUANTITY
// ============================

function decreaseQty(index) {
  const cart = getCart();

  if (!cart[index]) return;

  if (cart[index].quantity > 1) {
    cart[index].quantity -= 1;
  }

  saveCart(cart);
  loadCart();
}

// ============================
// REMOVE ITEM
// ============================

function removeItem(index) {
  const cart = getCart();

  if (!cart[index]) return;

  cart.splice(index, 1);

  saveCart(cart);
  loadCart();
}

function goToDelivery() {
  window.location.href = getPageUrl("pages/delivery-details.html");
}

function goToPayment() {
  window.location.href = getPageUrl("pages/payment.html");
}

// This is for the final "Checkout Fully" click
function finalizeOrder() {
  window.location.href = getPageUrl("pages/confirmed.html");
}

// --- FROM OTHER PAGES (The "Back" Logic) ---
function returnToOrder() {
  window.location.href = getPageUrl("pages/order-summary.html");
}

function login() {
  const email = document.getElementById("email");
  const password = document.getElementById("password");
  const phone = document.getElementById("phone");
  const confirmPassword = document.getElementById("confirmPassword");
  const agreement = document.getElementById("remember");

  if (!email || !password || !email.value.trim() || !password.value) {
    alert("Please enter your email and password.");
    return;
  }

  if (confirmPassword) {
    if (!phone || !phone.value.trim()) {
      alert("Please enter your phone number.");
      return;
    }

    if (password.value !== confirmPassword.value) {
      alert("Passwords do not match.");
      return;
    }

    if (!agreement || !agreement.checked) {
      alert("Please agree to the Terms and Privacy Policy.");
      return;
    }
  }

  window.location.href = getPageUrl("index.html");
}
