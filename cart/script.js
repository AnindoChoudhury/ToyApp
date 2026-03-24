/* ============================================
   CART PAGE INITIALIZATION
   This code runs when the cart page loads
   ============================================ */

function initCartPage() {
  displayCart();
}

function displayCart() {
  var cart = getCart();
  var container = document.getElementById("cartContainer");

  if (cart.length === 0) {
    container.innerHTML =
      '<div class="empty-state" style="grid-column: 1 / -1;">' +
      '  <div class="empty-state-icon">&#128722;</div>' +
      '  <h3 class="empty-state-title">Your cart is empty</h3>' +
      '  <p class="empty-state-text">Looks like you haven\'t added any toys yet. Start shopping to fill your cart!</p>' +
      '  <a href="../shop/shop.html" class="btn btn-primary btn-lg">Start Shopping</a>' +
      "</div>";
    return;
  }

  var cartItemsHtml = "";
  for (var i = 0; i < cart.length; i++) {
    var item = cart[i];
    var itemTotal = item.price * item.quantity;
    cartItemsHtml +=
      '<div class="cart-item" data-id="' +
      item.id +
      '">' +
      '  <div class="cart-item-image">' +
      '    <a href="product.html?id=' +
      item.id +
      '">' +
      '      <img src="' +
      item.image +
      '" alt="' +
      item.name +
      '">' +
      "    </a>" +
      "  </div>" +
      '  <div class="cart-item-info">' +
      '    <h3 class="cart-item-name">' +
      '      <a href="product.html?id=' +
      item.id +
      '">' +
      item.name +
      "</a>" +
      "    </h3>" +
      '    <p class="cart-item-price">' +
      formatPrice(item.price) +
      " each</p>" +
      '    <div class="cart-item-quantity">' +
      '      <button class="btn btn-sm btn-outline" onclick="changeItemQuantity(' +
      item.id +
      ', -1)">-</button>' +
      '      <span style="padding: 0 12px; font-weight: 700;">' +
      item.quantity +
      "</span>" +
      '      <button class="btn btn-sm btn-outline" onclick="changeItemQuantity(' +
      item.id +
      ', 1)">+</button>' +
      '      <button class="cart-item-remove" onclick="removeCartItem(' +
      item.id +
      ')">&#10005; Remove</button>' +
      "    </div>" +
      "  </div>" +
      '  <div style="text-align: right; min-width: 80px;">' +
      '    <p style="font-weight: 700; font-size: 18px; color: #FF6B6B;">' +
      formatPrice(itemTotal) +
      "</p>" +
      "  </div>" +
      "</div>";
  }

  var subtotal = calculateCartTotal();
  var shipping = subtotal >= 50 ? 0 : 5.99;
  var total = subtotal + shipping;

  var html =
    "<!-- Cart Items -->" +
    '<div class="cart-items">' +
    '  <h2 style="margin-bottom: 20px;">Your Items (' +
    cart.length +
    ")</h2>" +
    cartItemsHtml +
    '  <div style="margin-top: 20px; text-align: center;">' +
    '    <a href="shop.html" class="btn btn-outline">Continue Shopping</a>' +
    "  </div>" +
    "</div>" +
    "" +
    "<!-- Cart Summary and Checkout -->" +
    '<div class="cart-summary">' +
    '  <h3 class="cart-summary-title">Order Summary</h3>' +
    '  <div class="cart-summary-row">' +
    "    <span>Subtotal</span>" +
    "    <span>" +
    formatPrice(subtotal) +
    "</span>" +
    "  </div>" +
    '  <div class="cart-summary-row">' +
    "    <span>Shipping</span>" +
    "    <span>" +
    (shipping === 0 ? "FREE" : formatPrice(shipping)) +
    "</span>" +
    "  </div>" +
    (subtotal < 50
      ? '  <p style="font-size: 12px; color: #6C757D; margin: 8px 0;">Add ' +
        formatPrice(50 - subtotal) +
        " more for free shipping!</p>"
      : "") +
    '  <div class="cart-summary-row cart-summary-total">' +
    "    <span>Total</span>" +
    '    <span class="total-price">' +
    formatPrice(total) +
    "</span>" +
    "  </div>" +
    "  " +
    "  <!-- Checkout Form -->" +
    '  <form class="checkout-form" id="checkoutForm" onsubmit="return handleCheckout(event)">' +
    '    <h4 style="margin-bottom: 16px;">Checkout Details</h4>' +
    "    " +
    '    <div class="form-group">' +
    '      <label class="form-label" for="fullName">Full Name *</label>' +
    '      <input type="text" class="form-input" id="fullName" placeholder="John Doe" oninput="validateField(this, \'name\')">' +
    '      <p class="form-error">Please enter your full name</p>' +
    "    </div>" +
    "    " +
    '    <div class="form-group">' +
    '      <label class="form-label" for="email">Email Address *</label>' +
    '      <input type="email" class="form-input" id="email" placeholder="john@example.com" oninput="validateField(this, \'email\')">' +
    '      <p class="form-error">Please enter a valid email address</p>' +
    "    </div>" +
    "    " +
    '    <div class="form-group">' +
    '      <label class="form-label" for="phone">Phone Number *</label>' +
    '      <input type="tel" class="form-input" id="phone" placeholder="(555) 123-4567" oninput="validateField(this, \'phone\')">' +
    '      <p class="form-error">Please enter a valid phone number</p>' +
    "    </div>" +
    "    " +
    '    <div class="form-group">' +
    '      <label class="form-label" for="address">Shipping Address *</label>' +
    '      <input type="text" class="form-input" id="address" placeholder="123 Main St" oninput="validateField(this, \'address\')">' +
    '      <p class="form-error">Please enter your shipping address</p>' +
    "    </div>" +
    "    " +
    '    <div class="form-row">' +
    '      <div class="form-group">' +
    '        <label class="form-label" for="city">City *</label>' +
    '        <input type="text" class="form-input" id="city" placeholder="New York" oninput="validateField(this, \'city\')">' +
    '        <p class="form-error">Please enter your city</p>' +
    "      </div>" +
    '      <div class="form-group">' +
    '        <label class="form-label" for="zipCode">ZIP Code *</label>' +
    '        <input type="text" class="form-input" id="zipCode" placeholder="10001" oninput="validateField(this, \'zip\')">' +
    '        <p class="form-error">Please enter a valid ZIP code</p>' +
    "      </div>" +
    "    </div>" +
    "    " +
    '    <div class="form-group">' +
    '      <label class="form-label" for="cardNumber">Card Number *</label>' +
    '      <input type="text" class="form-input" id="cardNumber" placeholder="1234 5678 9012 3456" oninput="validateField(this, \'card\')">' +
    '      <p class="form-error">Please enter a valid card number</p>' +
    "    </div>" +
    "    " +
    '    <div class="form-row">' +
    '      <div class="form-group">' +
    '        <label class="form-label" for="expiry">Expiry Date *</label>' +
    '        <input type="text" class="form-input" id="expiry" placeholder="MM/YY" oninput="validateField(this, \'expiry\')">' +
    '        <p class="form-error">Please enter expiry date</p>' +
    "      </div>" +
    '      <div class="form-group">' +
    '        <label class="form-label" for="cvv">CVV *</label>' +
    '        <input type="text" class="form-input" id="cvv" placeholder="123" oninput="validateField(this, \'cvv\')">' +
    '        <p class="form-error">Please enter CVV</p>' +
    "      </div>" +
    "    </div>" +
    "    " +
    '    <button type="submit" class="btn btn-primary btn-lg" style="width: 100%; margin-top: 16px;">' +
    "      &#128274; Place Order - " +
    formatPrice(total) +
    "    </button>" +
    "    " +
    '    <p style="font-size: 12px; color: #6C757D; text-align: center; margin-top: 12px;">' +
    "      &#128274; Your payment information is secure" +
    "    </p>" +
    "  </form>" +
    "</div>";

  container.innerHTML = html;
}

function changeItemQuantity(itemId, change) {
  var cart = getCart();
  for (var i = 0; i < cart.length; i++) {
    if (cart[i].id === itemId) {
      var newQuantity = cart[i].quantity + change;
      if (newQuantity <= 0) {
        cart.splice(i, 1);
      } else if (newQuantity <= 10) {
        cart[i].quantity = newQuantity;
      }
      break;
    }
  }
  saveCart(cart);
  displayCart();
}

function removeCartItem(itemId) {
  removeFromCart(itemId);
  displayCart();
}

function validateField(input, type) {
  var value = input.value.trim();
  var isValid = false;
  if (type === "name" || type === "address" || type === "city") {
    isValid = validateRequired(value);
  } else if (type === "email") {
    isValid = validateEmail(value);
  } else if (type === "phone") {
    isValid = validatePhone(value);
  } else if (type === "zip") {
    isValid = validateZipCode(value);
  } else if (type === "card") {
    isValid = validateCreditCard(value);
  } else if (type === "expiry") {
    isValid = /^\d{2}\/\d{2}$/.test(value);
  } else if (type === "cvv") {
    isValid = /^\d{3,4}$/.test(value);
  }
  setValidationState(input, isValid);
  return isValid;
}

function handleCheckout(event) {
  event.preventDefault();
  var fields = [
    { element: document.getElementById("fullName"), type: "name" },
    { element: document.getElementById("email"), type: "email" },
    { element: document.getElementById("phone"), type: "phone" },
    { element: document.getElementById("address"), type: "address" },
    { element: document.getElementById("city"), type: "city" },
    { element: document.getElementById("zipCode"), type: "zip" },
    { element: document.getElementById("cardNumber"), type: "card" },
    { element: document.getElementById("expiry"), type: "expiry" },
    { element: document.getElementById("cvv"), type: "cvv" },
  ];
  var allValid = true;
  for (var i = 0; i < fields.length; i++) {
    var isValid = validateField(fields[i].element, fields[i].type);
    if (!isValid) {
      allValid = false;
    }
  }
  if (allValid) {
    localStorage.removeItem("toylandCart");
    updateCartBadge();
    var container = document.getElementById("cartContainer");
    container.innerHTML =
      '<div class="empty-state" style="grid-column: 1 / -1;">' +
      '  <div class="empty-state-icon">&#127881;</div>' +
      '  <h3 class="empty-state-title">Order Placed Successfully!</h3>' +
      '  <p class="empty-state-text">Thank you for your order! Your toys are on their way to bring joy and happiness.</p>' +
      '  <p style="color: #6C757D; margin-bottom: 24px;">Order confirmation has been sent to your email.</p>' +
      '  <a href="shop.html" class="btn btn-primary btn-lg">Continue Shopping</a>' +
      "</div>";
    triggerConfetti();
    triggerConfetti();
  } else {
    showToast("Please fill in all required fields correctly", "error");
  }
  return false;
}

document.addEventListener("DOMContentLoaded", initCartPage);
