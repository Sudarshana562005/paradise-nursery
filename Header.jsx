import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

export default function Header() {
  const cartItems = useSelector(state => state.cart.items);
  const totalQuantity = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <header style={{ display: "flex", justifyContent: "space-between", padding: "1rem 2rem", background: "#2e7d32", color: "white" }}>
      <h2><Link to="/" style={{ color: "white", textDecoration: "none" }}>Paradise Nursery</Link></h2>
      <nav>
        <Link to="/products" style={{ color: "white", marginRight: "1rem" }}>Products</Link>
        <Link to="/cart" style={{ color: "white" }}>
          🛒 {totalQuantity}
        </Link>
      </nav>
    </header>
  );
}
