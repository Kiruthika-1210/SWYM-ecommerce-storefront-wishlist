// src/components/Product/ProductList.jsx

import ProductCard from "./ProductCard";

function ProductList({
  products,
  wishlists,
  addProductToWishlist,
}) {
  return (
    <section>
      <h2>Products</h2>

      <div className="product-grid">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            wishlists={wishlists}
            addProductToWishlist={addProductToWishlist}
          />
        ))}
      </div>
    </section>
  );
}

export default ProductList;