import { useState } from "react";

function CreateWishlistForm({ createWishlist }) {
  const [wishlistName, setWishlistName] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    const result = createWishlist(wishlistName);

    if (!result.success) {
      setError(result.error);
      return;
    }

    setError("");
    setWishlistName("");
  };

  return (
    <section>
      <h2>Create Wishlist</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter wishlist name"
          value={wishlistName}
          onChange={(event) => {
            setWishlistName(event.target.value);

            // Clear any previous validation message
            // once the user starts editing again.
            if (error) {
              setError("");
            }
          }}
        />

        <button type="submit">
          Create Wishlist
        </button>
      </form>

      {error && (
        <p className="error-message">
          {error}
        </p>
      )}
    </section>
  );
}

export default CreateWishlistForm;