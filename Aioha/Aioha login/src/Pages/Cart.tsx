import { useContext } from "react";
import { CartContext } from "../Context/CartContext";

export default function Cart() {
  const cartContext = useContext(CartContext);
  if (!cartContext) return null;

  const { cart, removeFromCart } = cartContext;
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="cart-container">
      <h2 className="cart-title">Cart</h2>

      {cart.length === 0 ? (
        <p className="cart-empty">No items in cart</p>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {cart.map((p) => (
              <div key={p._id} className="cart-item">
                {p.image && <img src={p.image} alt={p.name} />}
                <div className="cart-item-details">
                  <h3>{p.name}</h3>
                  <p>${p.price}</p>
                  {p.rating && <p className="cart-rating">⭐ {p.rating}</p>}
                  {p.description && (
                    <p className="cart-desc">{p.description}</p>
                  )}
                </div>
                <button
                  onClick={() => removeFromCart(p._id)}
                  className="cart-remove-btn"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          <div className="cart-total">Total: ${total.toFixed(2)}</div>
        </>
      )}
    </div>
  );
}
