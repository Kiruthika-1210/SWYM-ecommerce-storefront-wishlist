// src/utils/mergeWishlists.js

export function mergeWishlists(firstProductIds, secondProductIds) {
  const mergedProductIds = [...firstProductIds];
  const seenProductIds = new Set(firstProductIds);

  for (const productId of secondProductIds) {
    if (!seenProductIds.has(productId)) {
      mergedProductIds.push(productId);
      seenProductIds.add(productId);
    }
  }

  return mergedProductIds;
}