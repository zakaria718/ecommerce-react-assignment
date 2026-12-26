
import { Link, NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Navbar() {
  const { cartCount } = useCart();

  return (
    <header className="navbar">
      <Link to="/" className="logo">
        Shop<span>Ease.</span>
      </Link>

      <nav className="nav-links">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/products">Products</NavLink>
        <NavLink to="/cart">Shopping Cart</NavLink>
      </nav>

      <Link to="/cart" className="cart-button">
        🛒 Cart ({cartCount})
      </Link>
    </header>
  );
}

export default Navbar;
