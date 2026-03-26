import { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";
import { products } from "../services/productService";

function ProductList() {
  const { addToCart } = useContext(CartContext);

  // ✅ state for filter
  const [category, setCategory] = useState("all");

  // ✅ filtering logic
  const filteredProducts =
    category === "all"
      ? products
      : products.filter((p) => p.category === category);

  return (
    <div>
      <h2 id="pro">Products</h2>

      {/* ✅ filter dropdown */}
      <select onChange={(e) => setCategory(e.target.value)}>
        <option value="all">All</option>
        <option value="Fashion">Fashion</option>
        <option value="Electronics">Electronics</option>
        <option value="Accessories">Accessories</option>
      </select>

      <div className="products">
        {/* ✅ use filteredProducts */}
        {filteredProducts.map((product) => (
          <div key={product.id} className="product-card">
            <p>{product.name}</p>
            <p>₹{product.price}</p>
            <p>{product.category}</p> {/* optional but good */}
            <button onClick={() => addToCart(product)}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductList;