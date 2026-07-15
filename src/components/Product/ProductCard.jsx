// src/components/Product/ProductCard.jsx

import { useEffect, useState } from "react";

function ProductCard({
  product,
  wishlists,
  addProductToWishlist,
}) {
  const [selectedWishlistId, setSelectedWishlistId] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (wishlists.length > 0 && !selectedWishlistId) {
      setSelectedWishlistId(wishlists[0].id);
    }

    if (wishlists.length === 0) {
      setSelectedWishlistId("");
    }
  }, [wishlists, selectedWishlistId]);

  const handleAdd = () => {
    const result = addProductToWishlist(
      selectedWishlistId,
      product.id
    );

    setMessage(result.success ? result.message : result.error);
  };

  return (
    <div className="product-card">
      <img
        src={product.image}
        alt={product.name}
        className="product-image"
      />

      <h3>{product.name}</h3>

      <p>{product.category}</p>

      <strong>₹{product.price}</strong>

      <div style={{ marginTop: "1rem" }}>
        <select
          value={selectedWishlistId}
          onChange={(event) =>
            setSelectedWishlistId(event.target.value)
          }
          disabled={wishlists.length === 0}
        >
          {wishlists.length === 0 ? (
            <option>No wishlists available</option>
          ) : (
            wishlists.map((wishlist) => (
              <option
                key={wishlist.id}
                value={wishlist.id}
              >
                {wishlist.name}
              </option>
            ))
          )}
        </select>
      </div>

      <button
        type="button"
        onClick={handleAdd}
        disabled={wishlists.length === 0}
        style={{ marginTop: "0.75rem" }}
      >
        Add to Wishlist
      </button>

      {message && (
        <p style={{ marginTop: "0.5rem" }}>
          {message}
        </p>
      )}
    </div>
  );
}

export default ProductCard;