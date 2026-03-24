/* ============================================
   WISHLIST PAGE INITIALIZATION
   This code runs when the wishlist page loads
   ============================================ */

function initWishlistPage() {
  displayWishlist();
}

function displayWishlist() {
  var wishlist = getWishlist();
  var container = document.getElementById("wishlistProducts");
  var countElement = document.getElementById("wishlistCount");

  // Update count text
  if (wishlist.length === 0) {
    countElement.textContent = "No items saved yet";
  } else if (wishlist.length === 1) {
    countElement.textContent = "1 item saved";
  } else {
    countElement.textContent = wishlist.length + " items saved";
  }

  // If wishlist is empty, show empty state
  if (wishlist.length === 0) {
    container.innerHTML =
      '<div class="empty-state" style="grid-column: 1 / -1;">' +
      '  <div class="empty-state-icon">&#9825;</div>' +
      '  <h3 class="empty-state-title">Your wishlist is empty</h3>' +
      '  <p class="empty-state-text">Start adding toys you love! Click the heart icon on any toy to save it for later.</p>' +
      '  <a href="../shop/shop.html" class="btn btn-primary btn-lg">Browse Toys</a>' +
      "</div>";
    return;
  }

  // Build wishlist cards HTML
  var html = "";
  for (var i = 0; i < wishlist.length; i++) {
    var item = wishlist[i];
    html += createWishlistCard(item);
  }
  container.innerHTML = html;
}

function createWishlistCard(item) {
  var html =
    '<div class="product-card" data-id="' +
    item.id +
    '">' +
    '  <div class="product-image">' +
    '    <a href="../product/product.html?id=' +
    item.id +
    '">' +
    '      <img src="' +
    item.image +
    '" alt="' +
    item.name +
    '">' +
    "    </a>" +
    '    <span class="product-age-badge">' +
    item.age +
    " yrs</span>" +
    '    <button class="product-wishlist-btn active" onclick="removeWishlistItem(' +
    item.id +
    ')">&#10084;</button>' +
    "  </div>" +
    '  <div class="product-info">' +
    '    <h3 class="product-name">' +
    '      <a href="../product/product.html?id=' +
    item.id +
    '">' +
    item.name +
    "</a>" +
    "    </h3>" +
    '    <div class="product-footer">' +
    '      <span class="product-price">' +
    formatPrice(item.price) +
    "</span>" +
    '      <button class="btn btn-cart btn-sm" onclick="moveToCart(' +
    item.id +
    ')">Add to Cart</button>' +
    "    </div>" +
    "  </div>" +
    "</div>";
  return html;
}

function removeWishlistItem(itemId) {
  removeFromWishlist(itemId);
  displayWishlist();
}

function moveToCart(itemId) {
  addToCart(itemId);
  removeFromWishlist(itemId);
  displayWishlist();
}

function clearWishlist() {
  localStorage.removeItem("toylandWishlist");
  updateWishlistBadge();
  displayWishlist();
  showToast("Wishlist cleared", "success");
}

document.addEventListener("DOMContentLoaded", initWishlistPage);
