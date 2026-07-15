// src/hooks/useWishlists.js

import { useEffect, useState } from "react";
import { generateId } from "../utils/generateId";
import { mergeWishlists } from "../utils/mergeWishlists";
import {
  loadWishlists,
  saveWishlists,
} from "../services/localStorageService";

export function useWishlists() {
  const [wishlists, setWishlists] = useState(() => loadWishlists());

  useEffect(() => {
    saveWishlists(wishlists);
  }, [wishlists]);

  const createWishlist = (name) => {
    const trimmedName = name.trim();

    if (!trimmedName) {
      return {
        success: false,
        error: "Wishlist name cannot be empty.",
      };
    }

    const newWishlist = {
      id: generateId(),
      name: trimmedName,
      productIds: [],
    };

    setWishlists((prevWishlists) => [
      ...prevWishlists,
      newWishlist,
    ]);

    return {
      success: true,
      wishlist: newWishlist,
      message: "Wishlist created successfully.",
    };
  };

  const addProductToWishlist = (wishlistId, productId) => {
    const wishlist = wishlists.find(
      (item) => item.id === wishlistId
    );

    if (!wishlist) {
      return {
        success: false,
        error: "Wishlist not found.",
      };
    }

    if (wishlist.productIds.includes(productId)) {
      return {
        success: false,
        error: "Product already exists in this wishlist.",
      };
    }

    setWishlists((prevWishlists) =>
      prevWishlists.map((item) =>
        item.id === wishlistId
          ? {
              ...item,
              productIds: [...item.productIds, productId],
            }
          : item
      )
    );

    return {
      success: true,
      message: "Product added successfully.",
    };
  };

  const mergeWishlist = (
    firstWishlistId,
    secondWishlistId,
    mergedWishlistName
  ) => {
    const trimmedName = mergedWishlistName.trim();

    if (!trimmedName) {
      return {
        success: false,
        error: "Merged wishlist name cannot be empty.",
      };
    }

    if (firstWishlistId === secondWishlistId) {
      return {
        success: false,
        error: "Please select two different wishlists.",
      };
    }

    const firstWishlist = wishlists.find(
      (wishlist) => wishlist.id === firstWishlistId
    );

    const secondWishlist = wishlists.find(
      (wishlist) => wishlist.id === secondWishlistId
    );

    if (!firstWishlist || !secondWishlist) {
      return {
        success: false,
        error: "One or both selected wishlists were not found.",
      };
    }

    const mergedProductIds = mergeWishlists(
      firstWishlist.productIds,
      secondWishlist.productIds
    );

    const newWishlist = {
      id: generateId(),
      name: trimmedName,
      productIds: mergedProductIds,
    };

    setWishlists((prevWishlists) => [
      ...prevWishlists,
      newWishlist,
    ]);

    return {
      success: true,
      wishlist: newWishlist,
      message: "Wishlists merged successfully.",
    };
  };

  return {
    wishlists,
    createWishlist,
    addProductToWishlist,
    mergeWishlist,
  };
}