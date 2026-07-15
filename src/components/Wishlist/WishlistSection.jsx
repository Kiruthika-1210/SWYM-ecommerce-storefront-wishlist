// src/components/Wishlist/WishlistSection.jsx

import CreateWishlistForm from "./CreateWishlistForm";
import MergeWishlistForm from "./MergeWishlistForm";
import WishlistList from "./WishlistList";

function WishlistSection({
  wishlists,
  createWishlist,
  mergeWishlist,
}) {
  return (
    <section>
      <h2>Wishlists</h2>

      <CreateWishlistForm
        createWishlist={createWishlist}
      />

      <MergeWishlistForm
        wishlists={wishlists}
        mergeWishlist={mergeWishlist}
      />

      <WishlistList
        wishlists={wishlists}
      />
    </section>
  );
}

export default WishlistSection;