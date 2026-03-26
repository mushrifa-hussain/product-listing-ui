import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function CartList() {
  const { cart, removeFromCart } = useContext(CartContext);

  return (
    <div className="cart-container">
      <h2>Your Cart</h2>

      {cart.length === 0 ? (
        <p>No items in cart</p>
      ) : (
        cart.map((item, index) => (
          <div className="cart-item" key={index}>
            <div>
              <h4>{item.name}</h4>
              <p>₹{item.price}</p>
            </div>

            <button onClick={() => removeFromCart(index)}>
              Remove
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default CartList;