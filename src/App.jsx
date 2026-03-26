import Navbar from "./components/Navbar";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import { CartProvider } from "./context/CartContext";
import "./App.css";

function App() {
  return (
    <CartProvider>
      <Navbar />
      <div className="main-content">
        <ProductList />
        <Cart />
      </div>
      
    </CartProvider>
  );
}

export default App;