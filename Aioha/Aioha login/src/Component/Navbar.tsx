import { Link } from "react-router-dom";
import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../Context/AuthContext";
import { CartContext } from "../Context/CartContext";

function Navbar() {
  const authContext = useContext(AuthContext);
  const cartContext = useContext(CartContext);

  const [animate, setAnimate] = useState(false);

  if (!authContext) return null;
  const { user, logout } = authContext;

  // 👉 Trigger bounce when cart length changes
  useEffect(() => {
    if (cartContext && cartContext.cart.length > 0) {
      setAnimate(true);
      const timer = setTimeout(() => setAnimate(false), 500); // match bounce duration
      return () => clearTimeout(timer);
    }
  }, [cartContext?.cart.length]);

  return (
    <nav style={{ marginBottom: "20px", position: "relative" }}>
      {!user ? (
        <Link to="/login">Login</Link>
      ) : (
        <>
          <Link to="/">Home</Link> |{" "}
          <Link to="/cart" style={{ position: "relative" }}>
            Cart
            {cartContext && cartContext.cart.length > 0 && (
              <span
                className={`cart-badge ${animate ? "bounce" : ""} pulse`}
              >
                {cartContext.cart.length}
              </span>
            )}
          </Link>{" "}
          | <Link to="/about">About Us</Link> |{" "}
          <Link to="/contact">Contact</Link> |{" "}
          <Link to="/help">Help</Link> |{" "}
          <button onClick={logout}>Logout</button>
        </>
      )}
    </nav>
  );
}

export default Navbar;
