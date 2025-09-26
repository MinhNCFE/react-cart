import { createContext, useState } from "react";
import axios from "axios";

// Tạo context
// eslint-disable-next-line react-refresh/only-export-components
export const Context = createContext();

// Provider
function CartContext({ children }) {
  const [cartCount, setCartCount] = useState(0);

    const fetchCart = () => {
      const token = localStorage.getItem("token");
      if (!token) return;

      axios
        .get("http://localhost:8080/api/cart", {
          headers: { Authorization: `Bearer ${token}` },
        })
        .then((res) => {
          const total = res.data.reduce((sum, item) => sum + item.quantity, 0);
          setCartCount(total);
        })
        .catch((err) => console.error("Error fetching cart:", err));
    };

  const addToCart = (productId, quantity = 1) => {
    const token = localStorage.getItem("token");
    if (!token) return;
    axios
      .post(
        "http://localhost:8080/api/cart",
        { productId, quantity },
        { headers: { Authorization: `Bearer ${token}` } }
      )
      .then(() => {
        setCartCount((prev) => prev + quantity);
      })
      .catch((err) => console.error("Error fetching cart:", err));
  };

  return (
    <Context.Provider value={{ cartCount, setCartCount, fetchCart, addToCart }}>
      {children}
    </Context.Provider>
  );
}

export default CartContext;
