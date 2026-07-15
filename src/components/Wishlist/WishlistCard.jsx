// src/components/Wishlist/WishlistCard.jsx

function WishlistCard({ wishlist }) {
  return (
    <article className="wishlist-card">
      <h3>{wishlist.name}</h3>

      <p>
        <strong>Products:</strong> {wishlist.productIds.length}
      </p>

      <p>
        <strong>ID:</strong> {wishlist.id}
      </p>
    </article>
  );
}

export default WishlistCard;