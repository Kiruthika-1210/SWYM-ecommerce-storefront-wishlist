// src/App.jsx

import Header from "./components/Layout/Header";
import ProductList from "./components/Product/ProductList";
import WishlistSection from "./components/Wishlist/WishlistSection";
import products from "./data/products";
import { useWishlists } from "./hooks/useWishlists";
import "./App.css";

function App() {
  const {
  wishlists,
  createWishlist,
  addProductToWishlist,
  mergeWishlist,
} = useWishlists();

  return (
    <>
      <Header />

      <main className="container">
        <ProductList
          products={products}
          wishlists={wishlists}
          addProductToWishlist={addProductToWishlist}
        />

        <WishlistSection
    wishlists={wishlists}
    createWishlist={createWishlist}
    mergeWishlist={mergeWishlist}
/>
      </main>
    </>
  );
}

export default App;