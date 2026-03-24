/* ============================================
   TOYLAND TOY STORE - MAIN JAVASCRIPT FILE
   Contains all the functionality for the toy store
   ============================================ */

/* ============================================
   TOY DATA
   This array holds all our toy products.
   Each toy has an id, name, age group, price, 
   description, and image URLs.
   ============================================ */
var toyData = [
  {
    id: 1,
    name: "Rainbow Stacking Rings",
    age: "0-2",
    price: 12.99,
    description:
      "Colorful stacking rings that help babies develop motor skills. Made from safe, BPA-free materials.",
    image: "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?w=400",
    images: [
      "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?w=400",
      "https://images.unsplash.com/photo-1558060370-d644479cb6f7?w=400",
      "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=400",
    ],
    trending: true,
  },
  {
    id: 2,
    name: "Soft Plush Teddy Bear",
    age: "0-2",
    price: 19.99,
    description:
      "An adorable, super-soft teddy bear perfect for cuddling. Safe for all ages.",
    image: "https://images.unsplash.com/photo-1559454403-b8fb88521f11?w=400",
    images: [
      "https://images.unsplash.com/photo-1559454403-b8fb88521f11?w=400",
      "https://images.unsplash.com/photo-1558060370-d644479cb6f7?w=400",
    ],
    trending: false,
  },
  {
    id: 3,
    name: "Musical Activity Cube",
    age: "0-2",
    price: 24.99,
    description:
      "A multi-sensory activity cube with lights, sounds, and textures to engage your little one.",
    image: "https://images.unsplash.com/photo-1558060370-d644479cb6f7?w=400",
    images: [
      "https://images.unsplash.com/photo-1558060370-d644479cb6f7?w=400",
      "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?w=400",
    ],
    trending: true,
  },
  {
    id: 4,
    name: "Wooden Shape Sorter",
    age: "2-4",
    price: 18.99,
    description:
      "Classic wooden toy with colorful shapes to sort. Helps develop problem-solving skills.",
    image: "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=400",
    images: [
      "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=400",
      "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?w=400",
    ],
    trending: true,
  },
  {
    id: 5,
    name: "Play-Doh Mega Pack",
    age: "2-4",
    price: 15.99,
    description:
      "24 cans of colorful Play-Doh for endless creative fun. Non-toxic and safe.",
    image: "https://images.unsplash.com/photo-1560859251-d563a49c5e4a?w=400",
    images: ["https://images.unsplash.com/photo-1560859251-d563a49c5e4a?w=400"],
    trending: false,
  },
  {
    id: 6,
    name: "Ride-On Dinosaur",
    age: "2-4",
    price: 45.99,
    description:
      "A bouncy ride-on dinosaur that helps develop balance and coordination.",
    image: "https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=400",
    images: [
      "https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=400",
    ],
    trending: true,
  },
  {
    id: 7,
    name: "LEGO DUPLO Train Set",
    age: "2-4",
    price: 39.99,
    description:
      "Build your own train with this colorful DUPLO set. Perfect for little builders.",
    image: "https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=400",
    images: [
      "https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=400",
      "https://images.unsplash.com/photo-1560859251-d563a49c5e4a?w=400",
    ],
    trending: true,
  },
  {
    id: 8,
    name: "Art Easel Set",
    age: "4-6",
    price: 49.99,
    description:
      "Double-sided easel with chalkboard and whiteboard. Includes art supplies.",
    image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=400",
    images: [
      "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=400",
    ],
    trending: false,
  },
  {
    id: 9,
    name: "LEGO Classic Bricks",
    age: "4-6",
    price: 29.99,
    description:
      "484 pieces of classic LEGO bricks in many colors. Build anything you imagine!",
    image: "https://images.unsplash.com/photo-1493689485253-f07fcbfc731b?w=400",
    images: [
      "https://images.unsplash.com/photo-1493689485253-f07fcbfc731b?w=400",
      "https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=400",
    ],
    trending: true,
  },
  {
    id: 10,
    name: "Barbie Dreamhouse",
    age: "4-6",
    price: 89.99,
    description:
      "The ultimate Barbie Dreamhouse with multiple rooms and furniture included.",
    image: "https://images.unsplash.com/photo-1613682988402-8c1de20f5232?w=400",
    images: [
      "https://images.unsplash.com/photo-1613682988402-8c1de20f5232?w=400",
    ],
    trending: true,
  },
  {
    id: 11,
    name: "Hot Wheels Track Set",
    age: "6-8",
    price: 34.99,
    description:
      "Build epic tracks and race your Hot Wheels cars at super speed!",
    image: "https://images.unsplash.com/photo-1594787318286-3d835c1d207f?w=400",
    images: [
      "https://images.unsplash.com/photo-1594787318286-3d835c1d207f?w=400",
    ],
    trending: false,
  },
  {
    id: 12,
    name: "Science Experiment Kit",
    age: "6-8",
    price: 27.99,
    description:
      "Over 50 exciting science experiments to do at home. Learn while having fun!",
    image: "https://images.unsplash.com/photo-1567427017947-545c5f8d16ad?w=400",
    images: [
      "https://images.unsplash.com/photo-1567427017947-545c5f8d16ad?w=400",
    ],
    trending: true,
  },
  {
    id: 13,
    name: "Remote Control Car",
    age: "6-8",
    price: 42.99,
    description:
      "High-speed RC car with rechargeable battery. Perfect for outdoor racing!",
    image: "https://images.unsplash.com/photo-1612881147485-c0c2d6a42b9c?w=400",
    images: [
      "https://images.unsplash.com/photo-1612881147485-c0c2d6a42b9c?w=400",
    ],
    trending: true,
  },
  {
    id: 14,
    name: "Board Game Collection",
    age: "6-8",
    price: 39.99,
    description:
      "A collection of 10 classic board games for family game night fun.",
    image: "https://images.unsplash.com/photo-1632501641765-e568d28b0015?w=400",
    images: [
      "https://images.unsplash.com/photo-1632501641765-e568d28b0015?w=400",
    ],
    trending: false,
  },
  {
    id: 15,
    name: "LEGO Technic Car",
    age: "8-12",
    price: 59.99,
    description:
      "Build an awesome working car with moving pistons and steering.",
    image: "https://images.unsplash.com/photo-1589254065878-42c9da997008?w=400",
    images: [
      "https://images.unsplash.com/photo-1589254065878-42c9da997008?w=400",
      "https://images.unsplash.com/photo-1493689485253-f07fcbfc731b?w=400",
    ],
    trending: true,
  },
  {
    id: 16,
    name: "Drone with Camera",
    age: "8-12",
    price: 79.99,
    description:
      "Easy-to-fly drone with HD camera. Capture amazing aerial photos!",
    image: "https://images.unsplash.com/photo-1508614589041-895b88991e3e?w=400",
    images: [
      "https://images.unsplash.com/photo-1508614589041-895b88991e3e?w=400",
    ],
    trending: true,
  },
  {
    id: 17,
    name: "Coding Robot",
    age: "8-12",
    price: 69.99,
    description: "Learn to code while building and programming your own robot.",
    image: "https://images.unsplash.com/photo-1535378917042-10a22c95931a?w=400",
    images: [
      "https://images.unsplash.com/photo-1535378917042-10a22c95931a?w=400",
    ],
    trending: true,
  },
  {
    id: 18,
    name: "Magic Set Deluxe",
    age: "8-12",
    price: 34.99,
    description:
      "Over 100 magic tricks to learn and amaze your friends and family!",
    image: "https://images.unsplash.com/photo-1509281373149-e957c6296406?w=400",
    images: [
      "https://images.unsplash.com/photo-1509281373149-e957c6296406?w=400",
    ],
    trending: false,
  },
  {
    id: 19,
    name: "Skateboard Pro",
    age: "8-12",
    price: 44.99,
    description:
      "High-quality skateboard perfect for beginners and intermediate riders.",
    image: "https://images.unsplash.com/photo-1547447134-cd3f5c716030?w=400",
    images: ["https://images.unsplash.com/photo-1547447134-cd3f5c716030?w=400"],
    trending: false,
  },
  {
    id: 20,
    name: "Telescope Explorer",
    age: "8-12",
    price: 54.99,
    description: "Explore the night sky with this powerful beginner telescope.",
    image: "https://images.unsplash.com/photo-1532968961962-8a0ff256bdb2?w=400",
    images: [
      "https://images.unsplash.com/photo-1532968961962-8a0ff256bdb2?w=400",
    ],
    trending: true,
  },
];

/* ============================================
   LOCAL STORAGE FUNCTIONS
   These functions save and load data from 
   the browser's local storage
   ============================================ */

/**
 * Gets the shopping cart from local storage
 * Returns an empty array if no cart exists
 */
function getCart() {
  var cartString = localStorage.getItem("toylandCart");
  if (cartString) {
    return JSON.parse(cartString);
  }
  return [];
}

/**
 * Saves the shopping cart to local storage
 */
function saveCart(cart) {
  localStorage.setItem("toylandCart", JSON.stringify(cart));
  updateCartBadge();
}

/**
 * Gets the wishlist from local storage
 * Returns an empty array if no wishlist exists
 */
function getWishlist() {
  var wishlistString = localStorage.getItem("toylandWishlist");
  if (wishlistString) {
    return JSON.parse(wishlistString);
  }
  return [];
}

/**
 * Saves the wishlist to local storage
 */
function saveWishlist(wishlist) {
  localStorage.setItem("toylandWishlist", JSON.stringify(wishlist));
  updateWishlistBadge();
}

/* ============================================
   CART FUNCTIONS
   Functions for adding, removing, and 
   updating items in the cart
   ============================================ */

/**
 * Adds a toy to the shopping cart
 * If the toy is already in the cart, increases the quantity
 */
function addToCart(toyId, quantity) {
  // Default quantity is 1
  if (quantity === undefined) {
    quantity = 1;
  }

  var cart = getCart();
  var toy = findToyById(toyId);

  if (!toy) {
    console.log("Toy not found!");
    return;
  }

  // Check if the toy is already in the cart
  var existingItem = null;
  for (var i = 0; i < cart.length; i++) {
    if (cart[i].id === toyId) {
      existingItem = cart[i];
      break;
    }
  }

  if (existingItem) {
    // If already in cart, just increase the quantity
    existingItem.quantity = existingItem.quantity + quantity;
  } else {
    // Add new item to cart
    cart.push({
      id: toy.id,
      name: toy.name,
      price: toy.price,
      image: toy.image,
      quantity: quantity,
    });
  }

  saveCart(cart);
  showToast("Added to cart: " + toy.name, "success");
  triggerConfetti();
}

/**
 * Removes a toy from the shopping cart
 */
function removeFromCart(toyId) {
  var cart = getCart();
  var newCart = [];

  // Create a new array without the removed item
  for (var i = 0; i < cart.length; i++) {
    if (cart[i].id !== toyId) {
      newCart.push(cart[i]);
    }
  }

  saveCart(newCart);
  showToast("Item removed from cart", "success");
}

/**
 * Updates the quantity of an item in the cart
 */
function updateCartQuantity(toyId, newQuantity) {
  var cart = getCart();

  for (var i = 0; i < cart.length; i++) {
    if (cart[i].id === toyId) {
      if (newQuantity <= 0) {
        // Remove item if quantity is 0 or less
        cart.splice(i, 1);
      } else {
        cart[i].quantity = newQuantity;
      }
      break;
    }
  }

  saveCart(cart);
}

/**
 * Calculates the total price of all items in the cart
 */
function calculateCartTotal() {
  var cart = getCart();
  var total = 0;

  for (var i = 0; i < cart.length; i++) {
    total = total + cart[i].price * cart[i].quantity;
  }

  return total;
}

/* ============================================
   WISHLIST FUNCTIONS
   Functions for adding and removing items
   from the wishlist
   ============================================ */

/**
 * Adds a toy to the wishlist
 */
function addToWishlist(toyId) {
  var wishlist = getWishlist();
  var toy = findToyById(toyId);

  if (!toy) {
    console.log("Toy not found!");
    return;
  }

  // Check if already in wishlist
  for (var i = 0; i < wishlist.length; i++) {
    if (wishlist[i].id === toyId) {
      showToast("Already in wishlist!", "error");
      return;
    }
  }

  // Add to wishlist
  wishlist.push({
    id: toy.id,
    name: toy.name,
    price: toy.price,
    image: toy.image,
    age: toy.age,
  });

  saveWishlist(wishlist);
  showToast("Added to wishlist: " + toy.name, "success");
}

/**
 * Removes a toy from the wishlist
 */
function removeFromWishlist(toyId) {
  var wishlist = getWishlist();
  var newWishlist = [];

  for (var i = 0; i < wishlist.length; i++) {
    if (wishlist[i].id !== toyId) {
      newWishlist.push(wishlist[i]);
    }
  }

  saveWishlist(newWishlist);
  showToast("Removed from wishlist", "success");
}

/**
 * Checks if a toy is in the wishlist
 */
function isInWishlist(toyId) {
  var wishlist = getWishlist();

  for (var i = 0; i < wishlist.length; i++) {
    if (wishlist[i].id === toyId) {
      return true;
    }
  }

  return false;
}

/**
 * Toggles a toy in/out of the wishlist
 */
function toggleWishlist(toyId) {
  if (isInWishlist(toyId)) {
    removeFromWishlist(toyId);
  } else {
    addToWishlist(toyId);
  }
}

/* ============================================
   HELPER FUNCTIONS
   Utility functions used throughout the app
   ============================================ */

/**
 * Finds a toy by its ID
 */
function findToyById(toyId) {
  for (var i = 0; i < toyData.length; i++) {
    if (toyData[i].id === toyId) {
      return toyData[i];
    }
  }
  return null;
}

/**
 * Updates the cart badge number in the header
 */
function updateCartBadge() {
  var cart = getCart();
  var totalItems = 0;

  for (var i = 0; i < cart.length; i++) {
    totalItems = totalItems + cart[i].quantity;
  }

  var badges = document.querySelectorAll(".cart-badge");
  for (var i = 0; i < badges.length; i++) {
    badges[i].textContent = totalItems;
    if (totalItems > 0) {
      badges[i].classList.remove("hidden");
    } else {
      badges[i].classList.add("hidden");
    }
  }
}

/**
 * Updates the wishlist badge number in the header
 */
function updateWishlistBadge() {
  var wishlist = getWishlist();
  var badges = document.querySelectorAll(".wishlist-badge");

  for (var i = 0; i < badges.length; i++) {
    badges[i].textContent = wishlist.length;
    if (wishlist.length > 0) {
      badges[i].classList.remove("hidden");
    } else {
      badges[i].classList.add("hidden");
    }
  }
}

/**
 * Formats a number as currency (USD)
 */
function formatPrice(price) {
  return "$" + price.toFixed(2);
}

/**
 * Gets the age label for display
 */
function getAgeLabel(age) {
  var labels = {
    "0-2": "Baby (0-2 years)",
    "2-4": "Toddler (2-4 years)",
    "4-6": "Preschool (4-6 years)",
    "6-8": "Kids (6-8 years)",
    "8-12": "Tweens (8-12 years)",
  };
  return labels[age] || age;
}

/* ============================================
   FILTERING AND SORTING FUNCTIONS
   Functions to filter and sort the toy list
   ============================================ */

/**
 * Filters toys by age group
 */
function filterByAge(toys, ageGroup) {
  if (!ageGroup || ageGroup === "all") {
    return toys;
  }

  var filtered = [];
  for (var i = 0; i < toys.length; i++) {
    if (toys[i].age === ageGroup) {
      filtered.push(toys[i]);
    }
  }
  return filtered;
}

/**
 * Filters toys by price range
 */
function filterByPrice(toys, minPrice, maxPrice) {
  var filtered = [];

  for (var i = 0; i < toys.length; i++) {
    var price = toys[i].price;

    if (minPrice !== null && price < minPrice) {
      continue;
    }
    if (maxPrice !== null && price > maxPrice) {
      continue;
    }

    filtered.push(toys[i]);
  }

  return filtered;
}

/**
 * Searches toys by name
 */
function searchToys(toys, searchTerm) {
  if (!searchTerm || searchTerm.trim() === "") {
    return toys;
  }

  var term = searchTerm.toLowerCase();
  var results = [];

  for (var i = 0; i < toys.length; i++) {
    var name = toys[i].name.toLowerCase();
    var description = toys[i].description.toLowerCase();

    if (name.indexOf(term) !== -1 || description.indexOf(term) !== -1) {
      results.push(toys[i]);
    }
  }

  return results;
}

/**
 * Sorts toys by a given criteria
 */
function sortToys(toys, sortBy) {
  var sorted = toys.slice(); // Create a copy of the array

  if (sortBy === "price-low") {
    // Sort by price: low to high
    sorted.sort(function (a, b) {
      return a.price - b.price;
    });
  } else if (sortBy === "price-high") {
    // Sort by price: high to low
    sorted.sort(function (a, b) {
      return b.price - a.price;
    });
  } else if (sortBy === "name-az") {
    // Sort alphabetically A-Z
    sorted.sort(function (a, b) {
      return a.name.localeCompare(b.name);
    });
  } else if (sortBy === "name-za") {
    // Sort alphabetically Z-A
    sorted.sort(function (a, b) {
      return b.name.localeCompare(a.name);
    });
  }

  return sorted;
}

/**
 * Gets trending toys
 */
function getTrendingToys() {
  var trending = [];

  for (var i = 0; i < toyData.length; i++) {
    if (toyData[i].trending) {
      trending.push(toyData[i]);
    }
  }

  return trending;
}

/* ============================================
   DOM RENDERING FUNCTIONS
   Functions to create and display HTML elements
   ============================================ */

/**
 * Creates a product card HTML element
 */
function createProductCard(toy) {
  var inWishlist = isInWishlist(toy.id);
  var wishlistClass = inWishlist ? "active" : "";
  var heartIcon = inWishlist ? "&#10084;" : "&#9825;";

  var html = '<div class="product-card" data-id="' + toy.id + '">';
  html += '  <div class="product-image">';
  html += '    <a href="product.html?id=' + toy.id + '">';
  html += '      <img src="' + toy.image + '" alt="' + toy.name + '">';
  html += "    </a>";
  html += '    <span class="product-age-badge">' + toy.age + " yrs</span>";
  html +=
    '    <button class="product-wishlist-btn ' +
    wishlistClass +
    '" onclick="toggleWishlist(' +
    toy.id +
    "); this.classList.toggle('active'); this.innerHTML = this.classList.contains('active') ? '&#10084;' : '&#9825;';\">" +
    heartIcon +
    "</button>";
  html += "  </div>";
  html += '  <div class="product-info">';
  html +=
    '    <h3 class="product-name"><a href="product.html?id=' +
    toy.id +
    '">' +
    toy.name +
    "</a></h3>";
  html += '    <p class="product-description">' + toy.description + "</p>";
  html += '    <div class="product-footer">';
  html +=
    '      <span class="product-price">' + formatPrice(toy.price) + "</span>";
  html +=
    '      <button class="btn btn-cart btn-sm" onclick="addToCart(' +
    toy.id +
    ')">Add to Cart</button>';
  html += "    </div>";
  html += "  </div>";
  html += "</div>";

  return html;
}

/**
 * Renders products to a container
 */
function renderProducts(toys, containerId) {
  var container = document.getElementById(containerId);

  if (!container) {
    console.log("Container not found: " + containerId);
    return;
  }

  if (toys.length === 0) {
    container.innerHTML =
      '<div class="empty-state"><div class="empty-state-icon">&#128533;</div><h3 class="empty-state-title">No toys found</h3><p class="empty-state-text">Try adjusting your filters or search terms.</p></div>';
    return;
  }

  var html = "";
  for (var i = 0; i < toys.length; i++) {
    html += createProductCard(toys[i]);
  }

  container.innerHTML = html;
}

/* ============================================
   TOAST NOTIFICATION FUNCTION
   Shows pop-up messages to the user
   ============================================ */

/**
 * Shows a toast notification
 */
function showToast(message, type) {
  // Create toast container if it doesn't exist
  var container = document.querySelector(".toast-container");
  if (!container) {
    container = document.createElement("div");
    container.className = "toast-container";
    document.body.appendChild(container);
  }

  // Create the toast element
  var toast = document.createElement("div");
  toast.className = "toast " + (type || "success");
  toast.innerHTML = "<span>" + message + "</span>";

  container.appendChild(toast);

  // Remove the toast after 3 seconds
  setTimeout(function () {
    toast.style.opacity = "0";
    setTimeout(function () {
      toast.remove();
    }, 300);
  }, 3000);
}

/* ============================================
   CONFETTI EFFECT
   Fun celebration animation for add to cart
   ============================================ */

/**
 * Triggers a confetti burst animation
 */
function triggerConfetti() {
  // Create confetti container if it doesn't exist
  var container = document.querySelector(".confetti-container");
  if (!container) {
    container = document.createElement("div");
    container.className = "confetti-container";
    document.body.appendChild(container);
  }

  // Colors for confetti pieces
  var colors = [
    "#FF6B6B",
    "#4ECDC4",
    "#FFE66D",
    "#A66CFF",
    "#FF9F43",
    "#26DE81",
  ];

  // Create 30 confetti pieces
  for (var i = 0; i < 30; i++) {
    createConfettiPiece(container, colors);
  }
}

/**
 * Creates a single confetti piece
 */
function createConfettiPiece(container, colors) {
  var confetti = document.createElement("div");

  // Random properties for each piece
  var color = colors[Math.floor(Math.random() * colors.length)];
  var left = Math.random() * 100;
  var size = Math.random() * 10 + 5;
  var duration = Math.random() * 2 + 2;
  var delay = Math.random() * 0.5;

  confetti.style.cssText =
    "position: fixed;" +
    "width: " +
    size +
    "px;" +
    "height: " +
    size +
    "px;" +
    "background-color: " +
    color +
    ";" +
    "left: " +
    left +
    "%;" +
    "top: -20px;" +
    "border-radius: 50%;" +
    "animation: confettiFall " +
    duration +
    "s ease-out " +
    delay +
    "s forwards;";

  container.appendChild(confetti);

  // Remove confetti after animation
  setTimeout(
    function () {
      confetti.remove();
    },
    (duration + delay) * 1000,
  );
}

// Add confetti animation keyframes
var style = document.createElement("style");
style.textContent =
  "@keyframes confettiFall { 0% { transform: translateY(0) rotate(0deg); opacity: 1; } 100% { transform: translateY(100vh) rotate(720deg); opacity: 0; } }";
document.head.appendChild(style);

/* ============================================
   FORM VALIDATION FUNCTIONS
   Functions to validate form inputs
   ============================================ */

/**
 * Validates an email address
 */
function validateEmail(email) {
  // Check if email contains @ symbol and a dot after it
  if (email.indexOf("@") === -1) {
    return false;
  }

  var parts = email.split("@");
  if (parts.length !== 2) {
    return false;
  }

  if (parts[0].length === 0 || parts[1].length === 0) {
    return false;
  }

  if (parts[1].indexOf(".") === -1) {
    return false;
  }

  return true;
}

/**
 * Validates a phone number (basic validation)
 */
function validatePhone(phone) {
  // Remove all non-digit characters
  var digits = phone.replace(/\D/g, "");

  // Check if we have at least 10 digits
  return digits.length >= 10;
}

/**
 * Validates that a field is not empty
 */
function validateRequired(value) {
  return value && value.trim().length > 0;
}

/**
 * Validates a credit card number (basic Luhn check)
 */
function validateCreditCard(number) {
  var digits = number.replace(/\D/g, "");
  return digits.length >= 13 && digits.length <= 19;
}

/**
 * Validates a ZIP code
 */
function validateZipCode(zip) {
  var digits = zip.replace(/\D/g, "");
  return digits.length === 5;
}

/**
 * Adds validation styling to an input
 */
function setValidationState(input, isValid) {
  input.classList.remove("valid", "invalid");

  if (isValid) {
    input.classList.add("valid");
  } else {
    input.classList.add("invalid");
  }
}

/* ============================================
   MOBILE MENU FUNCTIONS
   Functions for the mobile navigation menu
   ============================================ */

/**
 * Toggles the mobile menu open/closed
 */
function toggleMobileMenu() {
  var menu = document.querySelector(".nav-menu");
  if (menu) {
    menu.classList.toggle("active");
  }
}

/* ============================================
   CAROUSEL FUNCTIONS
   Functions for the trending toys carousel
   ============================================ */

/**
 * Scrolls the carousel left or right
 */
function scrollCarousel(direction) {
  var carousel = document.querySelector(".carousel");
  if (!carousel) return;

  var scrollAmount = 300;

  if (direction === "left") {
    carousel.scrollBy({ left: -scrollAmount, behavior: "smooth" });
  } else {
    carousel.scrollBy({ left: scrollAmount, behavior: "smooth" });
  }
}

/* ============================================
   FAQ ACCORDION FUNCTIONS
   Functions for the FAQ section
   ============================================ */

/**
 * Toggles an FAQ item open/closed
 */
function toggleFAQ(element) {
  var faqItem = element.parentElement;
  var isActive = faqItem.classList.contains("active");

  // Close all FAQ items
  var allItems = document.querySelectorAll(".faq-item");
  for (var i = 0; i < allItems.length; i++) {
    allItems[i].classList.remove("active");
  }

  // Open this item if it wasn't already open
  if (!isActive) {
    faqItem.classList.add("active");
  }
}

/* ============================================
   URL PARAMETER FUNCTIONS
   Functions to read URL parameters
   ============================================ */

/**
 * Gets a parameter from the URL query string
 */
function getUrlParameter(name) {
  var urlParams = new URLSearchParams(window.location.search);
  return urlParams.get(name);
}

/* ============================================
   INITIALIZATION
   Run when the page loads
   ============================================ */

// Update badges when page loads
document.addEventListener("DOMContentLoaded", function () {
  updateCartBadge();
  updateWishlistBadge();
});
