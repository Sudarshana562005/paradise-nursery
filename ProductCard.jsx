import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../features/cart/cartSlice.js";

export default function ProductCard({ product }) {
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.items);
  const isAdded = cartItems.some(item => item.id === product.id);

  const handleAdd = () => {
    if (!isAdded) {
      dispatch(addToCart(product));
    }
  };

  return (
    <div className="product-card">
      <img
        src={product.image}
        alt={product.name}
        style={{ width: "150px", height: "150px", objectFit: "cover", marginBottom: "0.5rem" }}
      />
      <h3>{product.name}</h3>
      <p>${product.price}</p>
      <button onClick={handleAdd} disabled={isAdded}>
        {isAdded ? "Added" : "Add to Cart"}
      </button>
    </div>
  );
}
