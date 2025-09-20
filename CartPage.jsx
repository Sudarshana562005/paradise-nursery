import { useSelector, useDispatch } from "react-redux";
import Header from "../components/Header.jsx";
import { increment, decrement, removeFromCart, clearCart } from "../features/cart/cartSlice.js";
import { Link } from "react-router-dom";

export default function CartPage() {
  const cartItems = useSelector(state => state.cart.items);
  const dispatch = useDispatch();

  const totalCost = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <div>
      <Header />
      <div style={{ padding: "2rem" }}>
        <h2>Shopping Cart ({cartItems.length} items)</h2>

        {cartItems.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          <div>
            {cartItems.map(item => (
              <div
                key={item.id}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "1rem",
                  marginBottom: "1rem",
                  padding: "1rem",
                  backgroundColor: "#fff",
                  borderRadius: "8px",
                  border: "1px solid #ccc"
                }}
              >
                <img
                  src={item.image}
                  alt={item.name}
                  style={{ width: "80px", height: "80px", objectFit: "cover", borderRadius: "5px" }}
                />
                <div style={{ flex: 1 }}>
                  <h4>{item.name}</h4>
                  <p>Unit Price: ${item.price}</p>
                  <div className="cart-controls">
                    <button onClick={() => dispatch(decrement(item.id))}>-</button>
                    <span style={{ margin: "0 0.5rem" }}>{item.quantity}</span>
                    <button onClick={() => dispatch(increment(item.id))}>+</button>
                    <button onClick={() => dispatch(removeFromCart(item.id))} style={{ marginLeft: "0.5rem" }}>
                      Delete
                    </button>
                  </div>
                </div>
                <p style={{ fontWeight: "bold" }}>Total: ${item.price * item.quantity}</p>
              </div>
            ))}

            <h3>Total Cost: ${totalCost}</h3>

            <div style={{ marginTop: "1rem" }}>
              <Link to="/products">
                <button style={{ marginRight: "1rem" }}>Continue Shopping</button>
              </Link>
              <button onClick={() => alert("Coming Soon")}>Checkout</button>
              <button onClick={() => dispatch(clearCart())} style={{ marginLeft: "1rem" }}>
                Clear Cart
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
