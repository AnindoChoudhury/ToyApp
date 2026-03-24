/* ============================================
   PRODUCT PAGE VARIABLES
   Store the current product and quantity
   ============================================ */
var currentProduct = null;
var selectedQuantity = 1;
var currentImageIndex = 0;

/* ============================================
   PRODUCT PAGE INITIALIZATION
   This code runs when the product page loads
   ============================================ */
function initProductPage() {
  var productId = getUrlParameter("id");
  if (!productId) {
    showProductError("No product selected");
    return;
  }
  productId = parseInt(productId);
  currentProduct = findToyById(productId);
  if (!currentProduct) {
    showProductError("Product not found");
    return;
  }
  displayProduct(currentProduct);
  loadRelatedProducts(currentProduct);
  document.title = currentProduct.name + " - Toyland";
}
function showProductError(message) {
  var container = document.getElementById("productDetail");
  container.innerHTML =
    '<div class="empty-state" style="grid-column: 1 / -1;">' +
    '  <div class="empty-state-icon">&#128533;</div>' +
    '  <h3 class="empty-state-title">' +
    message +
    "</h3>" +
    "  <p class=\"empty-state-text\">The toy you're looking for doesn't exist.</p>" +
    '  <a href="../shop/shop.html" class="btn btn-primary">Browse All Toys</a>' +
    "</div>";
}
function displayProduct(product) {
  var container = document.getElementById("productDetail");
  var inWishlist = isInWishlist(product.id);
  var wishlistBtnText = inWishlist
    ? "&#10084; In Wishlist"
    : "&#9825; Add to Wishlist";
  var thumbnailsHtml = "";
  for (var i = 0; i < product.images.length; i++) {
    var activeClass = i === 0 ? "active" : "";
    thumbnailsHtml +=
      '<div class="thumbnail ' +
      activeClass +
      '" onclick="changeMainImage(' +
      i +
      ')">' +
      '  <img src="' +
      product.images[i] +
      '" alt="' +
      product.name +
      " view " +
      (i + 1) +
      '">' +
      "</div>";
  }
  var html =
    "<!-- Product Gallery -->" +
    '<div class="product-gallery">' +
    '  <div class="main-image">' +
    '    <img id="mainProductImage" src="' +
    product.images[0] +
    '" alt="' +
    product.name +
    '">' +
    "  </div>" +
    '  <div class="thumbnail-images">' +
    thumbnailsHtml +
    "</div>" +
    "</div>" +
    "" +
    "<!-- Product Info -->" +
    '<div class="product-detail-info">' +
    '  <h1 class="product-detail-title">' +
    product.name +
    "</h1>" +
    '  <p class="product-detail-price">' +
    formatPrice(product.price) +
    "</p>" +
    '  <div class="product-detail-age">' +
    "    <span>&#127880;</span>" +
    "    <span>Ages " +
    product.age +
    " years</span>" +
    "  </div>" +
    '  <p class="product-detail-description">' +
    product.description +
    "</p>" +
    "  " +
    "  <!-- Quantity Selector -->" +
    '  <div class="quantity-selector">' +
    '    <span class="quantity-label">Quantity:</span>' +
    '    <div class="quantity-controls">' +
    '      <button class="quantity-btn" onclick="changeQuantity(-1)">-</button>' +
    '      <input type="number" class="quantity-input" id="quantityInput" value="1" min="1" max="10" onchange="updateQuantity()">' +
    '      <button class="quantity-btn" onclick="changeQuantity(1)">+</button>' +
    "    </div>" +
    "  </div>" +
    "  " +
    "  <!-- Action Buttons -->" +
    '  <div class="product-actions">' +
    '    <button class="btn btn-cart btn-lg" onclick="addProductToCart()">' +
    "      &#128722; Add to Cart" +
    "    </button>" +
    '    <button class="btn btn-wishlist btn-lg" id="wishlistBtn" onclick="toggleProductWishlist()">' +
    "      " +
    wishlistBtnText +
    "    </button>" +
    "  </div>" +
    "  " +
    "  <!-- Product Features -->" +
    '  <div style="margin-top: 24px; padding-top: 24px; border-top: 1px solid #E9ECEF;">' +
    '    <h3 style="margin-bottom: 12px;">Why You\'ll Love It</h3>' +
    '    <ul style="color: #6C757D; line-height: 2;">' +
    "      <li>&#10003; Safe, high-quality materials</li>" +
    "      <li>&#10003; Age-appropriate design</li>" +
    "      <li>&#10003; Encourages learning through play</li>" +
    "      <li>&#10003; Free shipping on orders over $50</li>" +
    "    </ul>" +
    "  </div>" +
    "</div>";
  container.innerHTML = html;
  document.getElementById("breadcrumbProduct").textContent = product.name;
}
function changeMainImage(index) {
  if (!currentProduct || !currentProduct.images[index]) return;
  currentImageIndex = index;
  var mainImage = document.getElementById("mainProductImage");
  mainImage.src = currentProduct.images[index];
  var thumbnails = document.querySelectorAll(".thumbnail");
  for (var i = 0; i < thumbnails.length; i++) {
    thumbnails[i].classList.remove("active");
  }
  thumbnails[index].classList.add("active");
}
function changeQuantity(amount) {
  var input = document.getElementById("quantityInput");
  var newValue = parseInt(input.value) + amount;
  if (newValue < 1) newValue = 1;
  if (newValue > 10) newValue = 10;
  input.value = newValue;
  selectedQuantity = newValue;
}
function updateQuantity() {
  var input = document.getElementById("quantityInput");
  var value = parseInt(input.value);
  if (isNaN(value) || value < 1) value = 1;
  if (value > 10) value = 10;
  input.value = value;
  selectedQuantity = value;
}
function addProductToCart() {
  if (!currentProduct) return;
  addToCart(currentProduct.id, selectedQuantity);
}
function toggleProductWishlist() {
  if (!currentProduct) return;
  toggleWishlist(currentProduct.id);
  var btn = document.getElementById("wishlistBtn");
  if (isInWishlist(currentProduct.id)) {
    btn.innerHTML = "&#10084; In Wishlist";
  } else {
    btn.innerHTML = "&#9825; Add to Wishlist";
  }
}
function loadRelatedProducts(product) {
  var related = [];
  for (var i = 0; i < toyData.length; i++) {
    if (toyData[i].age === product.age && toyData[i].id !== product.id) {
      related.push(toyData[i]);
    }
  }
  related = related.slice(0, 4);
  renderProducts(related, "relatedProducts");
}
document.addEventListener("DOMContentLoaded", initProductPage);
