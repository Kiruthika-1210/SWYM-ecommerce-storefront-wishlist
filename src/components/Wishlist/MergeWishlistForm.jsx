// src/components/Wishlist/MergeWishlistForm.jsx

import { useEffect, useState } from "react";

function MergeWishlistForm({ wishlists, mergeWishlist }) {
  const [firstWishlistId, setFirstWishlistId] = useState("");
  const [secondWishlistId, setSecondWishlistId] = useState("");
  const [mergedWishlistName, setMergedWishlistName] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (wishlists.length >= 2) {
      setFirstWishlistId((current) => current || wishlists[0].id);
      setSecondWishlistId((current) => current || wishlists[1].id);
    } else {
      setFirstWishlistId("");
      setSecondWishlistId("");
    }
  }, [wishlists]);

  const handleSubmit = (event) => {
    event.preventDefault();

    const result = mergeWishlist(
      firstWishlistId,
      secondWishlistId,
      mergedWishlistName
    );

    if (result.success) {
      setMessage(result.message);
      setMergedWishlistName("");
    } else {
      setMessage(result.error);
    }
  };

  return (
    <section>
      <h2>Merge Wishlists</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="first-wishlist">
            First Wishlist
          </label>

          <select
            id="first-wishlist"
            value={firstWishlistId}
            onChange={(event) =>
              setFirstWishlistId(event.target.value)
            }
            disabled={wishlists.length < 2}
          >
            {wishlists.map((wishlist) => (
              <option
                key={wishlist.id}
                value={wishlist.id}
              >
                {wishlist.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="second-wishlist">
            Second Wishlist
          </label>

          <select
            id="second-wishlist"
            value={secondWishlistId}
            onChange={(event) =>
              setSecondWishlistId(event.target.value)
            }
            disabled={wishlists.length < 2}
          >
            {wishlists.map((wishlist) => (
              <option
                key={wishlist.id}
                value={wishlist.id}
              >
                {wishlist.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="merged-name">
            Merged Wishlist Name
          </label>

          <input
            id="merged-name"
            type="text"
            placeholder="Enter merged wishlist name"
            value={mergedWishlistName}
            onChange={(event) => {
              setMergedWishlistName(event.target.value);

              if (message) {
                setMessage("");
              }
            }}
          />
        </div>

        <button
          type="submit"
          disabled={wishlists.length < 2}
        >
          Merge Wishlists
        </button>
      </form>

      {wishlists.length < 2 && (
        <p>
          Create at least two wishlists to enable merging.
        </p>
      )}

      {message && (
        <p>{message}</p>
      )}
    </section>
  );
}

export default MergeWishlistForm;