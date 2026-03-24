/* ============================================
   SHOP PAGE INITIALIZATION
   This code runs when the shop page loads
   ============================================ */

/**
 * Initializes the shop page
 * Checks for URL parameters and loads products
 */
function initShopPage() {
  // Check if there's an age filter in the URL
  var urlAge = getUrlParameter("age");
  if (urlAge) {
    var ageSelect = document.getElementById("ageFilter");
    if (ageSelect) {
      ageSelect.value = urlAge;
    }
  }

  // Load and display products
  applyShopFilters();
}

/**
 * Applies all filters and sorting to the product list
 * This function is called whenever a filter changes
 */
function applyShopFilters() {
  // Get the search term
  var searchInput = document.getElementById("searchInput");
  var searchTerm = searchInput ? searchInput.value : "";

  // Get the age filter value
  var ageSelect = document.getElementById("ageFilter");
  var selectedAge = ageSelect ? ageSelect.value : "all";

  // Get the price filter value
  var priceSelect = document.getElementById("priceFilter");
  var selectedPrice = priceSelect ? priceSelect.value : "all";

  // Get the sort option
  var sortSelect = document.getElementById("sortSelect");
  var sortBy = sortSelect ? sortSelect.value : "default";

  // Start with all toys
  var filteredToys = toyData.slice();

  // Step 1: Apply search filter
  if (searchTerm && searchTerm.trim() !== "") {
    filteredToys = searchToys(filteredToys, searchTerm);
  }

  // Step 2: Apply age filter
  if (selectedAge !== "all") {
    filteredToys = filterByAge(filteredToys, selectedAge);
  }

  // Step 3: Apply price filter
  if (selectedPrice !== "all") {
    var priceParts = selectedPrice.split("-");
    var minPrice = parseFloat(priceParts[0]);
    var maxPrice = priceParts[1] ? parseFloat(priceParts[1]) : null;
    filteredToys = filterByPrice(filteredToys, minPrice, maxPrice);
  }

  // Step 4: Apply sorting
  if (sortBy !== "default") {
    filteredToys = sortToys(filteredToys, sortBy);
  }

  // Update the results count text
  updateResultsCount(filteredToys.length);

  // Render the filtered and sorted products
  renderProducts(filteredToys, "shopProducts");
}

/**
 * Updates the "Showing X toys" text
 */
function updateResultsCount(count) {
  var resultsElement = document.getElementById("resultsCount");
  if (resultsElement) {
    if (count === 0) {
      resultsElement.textContent = "No toys found matching your criteria";
    } else if (count === 1) {
      resultsElement.textContent = "Showing 1 toy";
    } else {
      resultsElement.textContent = "Showing " + count + " toys";
    }
  }
}

/**
 * Clears all filters and shows all products
 */
function clearFilters() {
  document.getElementById("searchInput").value = "";
  document.getElementById("ageFilter").value = "all";
  document.getElementById("priceFilter").value = "all";
  document.getElementById("sortSelect").value = "default";
  applyShopFilters();
}

// Initialize the page when it loads

document.addEventListener("DOMContentLoaded", initShopPage);
