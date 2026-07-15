// src/services/localStorageService.js

const STORAGE_KEY = "wishlists";

export function loadWishlists() {
  try {
    const storedValue = localStorage.getItem(STORAGE_KEY);

    if (!storedValue) {
      return [];
    }

    const parsedValue = JSON.parse(storedValue);

    return Array.isArray(parsedValue) ? parsedValue : [];
  } catch (error) {
    console.error("Failed to load wishlists from LocalStorage:", error);
    return [];
  }
}

export function saveWishlists(wishlists) {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(wishlists)
    );
  } catch (error) {
    console.error("Failed to save wishlists to LocalStorage:", error);
  }
}