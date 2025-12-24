// DOM Elements
const foxBtn = document.getElementById("fox_btn");
const foxResult = document.getElementById("fox_result");
const placeholder = foxResult.querySelector(".placeholder");
const skeletonLoader = document.getElementById("skeleton-loader");
const favoriteBtn = document.getElementById("favorite-btn");
const downloadBtn = document.getElementById("download-btn");
const viewFavoritesBtn = document.getElementById("view-favorites-btn");
const favoritesCount = document.getElementById("favorites-count");
const viewCount = document.getElementById("view-count");
const themeToggle = document.getElementById("theme-toggle");
const themeIcon = themeToggle.querySelector(".theme-icon");
const favoritesModal = document.getElementById("favorites-modal");
const closeModal = document.getElementById("close-modal");
const favoritesGrid = document.getElementById("favorites-grid");

// State
let currentFoxImage = null;
let favorites = [];
let viewCounter = 0;

// Initialize
document.addEventListener("DOMContentLoaded", () => {
  initializeTheme();
  loadFavorites();
  loadViewCounter();
  updateFavoritesCount();
  setupEventListeners();
  // Auto-load on page load
  getRandomFox();
});

// Event Listeners Setup
function setupEventListeners() {
  foxBtn.addEventListener("click", getRandomFox);
  favoriteBtn.addEventListener("click", toggleFavorite);
  downloadBtn.addEventListener("click", downloadImage);
  viewFavoritesBtn.addEventListener("click", openFavoritesModal);
  closeModal.addEventListener("click", closeFavoritesModal);
  favoritesModal.addEventListener("click", (e) => {
    if (e.target === favoritesModal) {
      closeFavoritesModal();
    }
  });
  themeToggle.addEventListener("click", toggleTheme);
}

// Theme Management
function initializeTheme() {
  const savedTheme = localStorage.getItem("theme") || "light";
  document.documentElement.setAttribute("data-theme", savedTheme);
  updateThemeIcon(savedTheme);
}

function toggleTheme() {
  const currentTheme = document.documentElement.getAttribute("data-theme");
  const newTheme = currentTheme === "light" ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", newTheme);
  localStorage.setItem("theme", newTheme);
  updateThemeIcon(newTheme);
}

function updateThemeIcon(theme) {
  themeIcon.textContent = theme === "light" ? "🌙" : "☀️";
}

// Favorites Management
function loadFavorites() {
  const saved = localStorage.getItem("favorites");
  favorites = saved ? JSON.parse(saved) : [];
}

function saveFavorites() {
  localStorage.setItem("favorites", JSON.stringify(favorites));
  updateFavoritesCount();
}

function updateFavoritesCount() {
  favoritesCount.textContent = favorites.length;
}

function toggleFavorite() {
  if (!currentFoxImage) return;

  const index = favorites.findIndex((fav) => fav === currentFoxImage);
  if (index > -1) {
    favorites.splice(index, 1);
    favoriteBtn.classList.remove("active");
  } else {
    favorites.push(currentFoxImage);
    favoriteBtn.classList.add("active");
  }
  saveFavorites();
}

function isFavorite(imageUrl) {
  return favorites.includes(imageUrl);
}

function removeFavorite(imageUrl) {
  favorites = favorites.filter((fav) => fav !== imageUrl);
  saveFavorites();
  renderFavorites();
  if (currentFoxImage === imageUrl) {
    favoriteBtn.classList.remove("active");
  }
}

function renderFavorites() {
  if (favorites.length === 0) {
    favoritesGrid.innerHTML = '<p class="no-favorites">No favorites yet. Start saving your favorite foxes! 🦊</p>';
    return;
  }

  favoritesGrid.innerHTML = favorites
    .map(
      (url, index) => `
    <div class="favorite-item">
      <img src="${url}" alt="Favorite fox ${index + 1}" />
      <button class="favorite-item-remove" data-url="${escapeHtml(url)}" aria-label="Remove favorite">×</button>
    </div>
  `
    )
    .join("");

  // Add event listeners to remove buttons
  const removeButtons = favoritesGrid.querySelectorAll(".favorite-item-remove");
  removeButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const url = btn.getAttribute("data-url");
      removeFavorite(url);
    });
  });
}

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

function openFavoritesModal() {
  renderFavorites();
  favoritesModal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function closeFavoritesModal() {
  favoritesModal.classList.add("hidden");
  document.body.style.overflow = "";
}

// View Counter
function loadViewCounter() {
  const saved = localStorage.getItem("viewCounter");
  viewCounter = saved ? parseInt(saved, 10) : 0;
  updateViewCounter();
}

function incrementViewCounter() {
  viewCounter++;
  localStorage.setItem("viewCounter", viewCounter);
  updateViewCounter();
}

function updateViewCounter() {
  viewCount.textContent = `Foxes viewed: ${viewCounter}`;
}

// Download Image
function downloadImage() {
  if (!currentFoxImage) return;

  fetch(currentFoxImage)
    .then((res) => res.blob())
    .then((blob) => {
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "random-fox.jpg";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
    })
    .catch((error) => {
      console.error("Error downloading image:", error);
      alert("Failed to download image. Please try again.");
    });
}

// Fetch Random Fox
function getRandomFox() {
  // Prevent multiple clicks while loading
  if (foxBtn.disabled) {
    return;
  }

  // Show loading state
  setLoadingState(true);

  // Fetch random fox image
  fetch("https://randomfox.ca/floof/")
    .then((res) => {
      if (!res.ok) {
        throw new Error("Failed to fetch fox image");
      }
      return res.json();
    })
    .then((data) => {
      currentFoxImage = data.image;
      displayFoxImage(data.image);
    })
    .catch((error) => {
      console.error("Error fetching fox:", error);
      setLoadingState(false);
      showError("Error loading fox. Please try again.");
    });
}

function displayFoxImage(imageUrl) {
  // Hide placeholder
  if (placeholder) {
    placeholder.classList.add("hidden");
  }

  // Show skeleton loader
  if (skeletonLoader) {
    skeletonLoader.classList.remove("hidden");
  }

  // Create and configure image element
  const img = document.createElement("img");
  img.src = imageUrl;
  img.alt = "Random fox";

  // Clear previous image
  const existingImg = foxResult.querySelector("img");
  if (existingImg) {
    existingImg.remove();
  }

  // Wait for image to load
  img.onload = () => {
    // Hide skeleton loader
    if (skeletonLoader) {
      skeletonLoader.classList.add("hidden");
    }

    // Add image to DOM
    foxResult.appendChild(img);

    // Update UI after image loads
    setLoadingState(false);
    incrementViewCounter();
    updateFavoriteButton();
    downloadBtn.classList.remove("hidden");
    downloadBtn.disabled = false;
  };

  // Handle image load errors
  img.onerror = () => {
    setLoadingState(false);
    if (skeletonLoader) {
      skeletonLoader.classList.add("hidden");
    }
    showError("Failed to load image");
  };
}

function updateFavoriteButton() {
  if (!currentFoxImage) {
    favoriteBtn.classList.add("hidden");
    return;
  }

  favoriteBtn.classList.remove("hidden");
  if (isFavorite(currentFoxImage)) {
    favoriteBtn.classList.add("active");
  } else {
    favoriteBtn.classList.remove("active");
  }
}

function setLoadingState(isLoading) {
  foxBtn.disabled = isLoading;
  foxBtn.textContent = isLoading ? "Loading..." : "Get Fox";
  downloadBtn.disabled = isLoading;
  favoriteBtn.disabled = isLoading;
}

function showError(message) {
  if (placeholder) {
    placeholder.classList.remove("hidden");
    placeholder.textContent = message;
  }
  downloadBtn.classList.add("hidden");
  favoriteBtn.classList.add("hidden");
}
