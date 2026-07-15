// src/components/Wishlist/WishlistList.jsx

import WishlistCard from "./WishlistCard";

function WishlistList({ wishlists }) {
  if (wishlists.length === 0) {
    return (
      <p className="empty-state">
        No wishlists created yet.
      </p>
    );
  }

  return (
    <section>
      {wishlists.map((wishlist) => (
        <WishlistCard
          key={wishlist.id}
          wishlist={wishlist}
        />
      ))}
    </section>
  );
}

export default WishlistList;