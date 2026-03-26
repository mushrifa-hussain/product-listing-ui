import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Navbar() {
  const { cart } = useContext(CartContext);

  return (
    <div className="navbar">
        <h2>E-Commerce</h2>
        <div className="cart-count">Cart: {cart.length}</div>
    </div>
  );
}

export default Navbar;