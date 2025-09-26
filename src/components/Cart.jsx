// src/components/Cart.jsx
import { useContext, useEffect, useState } from "react";
import axios from "axios";
import { FaMinus, FaPlus, FaTimes } from "react-icons/fa";
import { Context } from "./CartContext";

function Cart() {
  const [cartItems, setCartItems] = useState([]);
  const token = localStorage.getItem("token");
  const { fetchCart } = useContext(Context);

  useEffect(() => {
    if (!token) return;

    axios
      .get("http://localhost:8080/api/cart", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        setCartItems(res.data);
      })
      .catch((err) => {
        console.error("Error fetching cart:", err);
      });
  }, []);

  const handleIncrement = (productId, quantity) => {
    if (!token) return;
    axios
      .put(
        `http://localhost:8080/api/cart/products/${productId}?quantity=${
          quantity + 1
        }`,
        {},
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      )
      .then(() => {
        setCartItems((prev) =>
          prev.map((item) =>
            item.productId === productId
              ? { ...item, quantity: item.quantity + 1 }
              : item
          )
        );
        fetchCart();
      })
      .catch((err) => {
        console.error("Error fetching cart:", err);
      });
  };

  const handleDecrement = (productId, quantity) => {
    if (!token) return;
    if (quantity == 1) return;
    axios
      .put(
        `http://localhost:8080/api/cart/products/${productId}?quantity=${
          quantity - 1
        }`,
        {},
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      )
      .then(() => {
        setCartItems((prev) =>
          prev.map((item) =>
            item.productId === productId
              ? { ...item, quantity: item.quantity - 1 }
              : item
          )
        );
        fetchCart();
      })
      .catch((err) => {
        console.error("Error fetching cart:", err);
      });
  };

  const handleRemove = (productId) => {
    if (!token) return;
    axios
      .delete(`http://localhost:8080/api/cart/products/${productId}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then(() => {
        setCartItems((prev) =>
          prev.filter((item) => item.productId !== productId)
        );
        fetchCart();
      })
      .catch((err) => {
        console.error("Error fetching cart:", err);
      });
  };

  return (
    <section className="h-100 h-custom" style={{ backgroundColor: "#d2c9ff" }}>
      <div className="container py-5 h-100">
        <div className="row d-flex justify-content-center align-items-center h-100">
          <div className="col-12">
            <div
              className="card card-registration card-registration-2"
              style={{ borderRadius: "15px" }}
            >
              <div className="card-body p-0">
                <div className="row g-0">
                  {/* LEFT */}
                  <div className="col-lg-8">
                    <div className="p-5">
                      <div className="d-flex justify-content-between align-items-center mb-5">
                        <h1 className="fw-bold mb-0">Shopping Cart</h1>
                        <h6 className="mb-0 text-muted">
                          {cartItems.length} items
                        </h6>
                      </div>

                      {cartItems.map((item) => (
                        <div
                          className="row mb-4 d-flex justify-content-between align-items-center"
                          key={item.id}
                        >
                          <div className="col-md-3 col-lg-3 col-xl-3">
                            <h6 className="text-muted">{item.productName}</h6>
                            <h6 className="mb-0">{item.categoryName}</h6>
                          </div>
                          <div className="col-md-3 col-lg-3 col-xl-2 d-flex">
                            <button
                              className="btn btn-link px-2"
                              onClick={() =>
                                handleDecrement(item.productId, item.quantity)
                              }
                            >
                              <FaMinus />
                            </button>
                            <input
                              min="0"
                              name="quantity"
                              value={item.quantity}
                              type="number"
                              className="form-control form-control-sm text-center"
                              style={{ width: "60px" }}
                              readOnly
                            />

                            <button
                              className="btn btn-link px-2"
                              onClick={() =>
                                handleIncrement(item.productId, item.quantity)
                              }
                            >
                              <FaPlus />
                            </button>
                          </div>
                          <div className="col-md-3 col-lg-2 col-xl-2 offset-lg-1">
                            <h6 className="mb-0">
                              {item.productPrice * item.quantity} VND
                            </h6>
                          </div>
                          <div className="col-md-1 col-lg-1 col-xl-1 text-end">
                            <button
                              className="btn btn-sm text-muted"
                              onClick={() => handleRemove(item.productId)}
                            >
                              <FaTimes />
                            </button>
                          </div>
                        </div>
                      ))}

                      <div className="pt-5">
                        <h6 className="mb-0">
                          <a href="/" className="text-body">
                            <i className="fas fa-long-arrow-alt-left me-2"></i>
                            Back to shop
                          </a>
                        </h6>
                      </div>
                    </div>
                  </div>

                  {/* RIGHT */}
                  <div className="col-lg-4 bg-body-tertiary">
                    <div className="p-5">
                      <h3 className="fw-bold mb-5 mt-2 pt-1">Summary</h3>
                      <div className="d-flex justify-content-between mb-4">
                        <h5 className="text-uppercase">
                          items {cartItems.length}
                        </h5>
                        <h5>
                          {cartItems.reduce(
                            (sum, i) => sum + i.quantity * i.productPrice,
                            0
                          )}
                        </h5>
                      </div>

                      <h5 className="text-uppercase mb-3">Shipping</h5>
                      <div className="mb-4 pb-2">
                        <select className="form-select">
                          <option value="1">Standard Delivery - €5.00</option>
                          <option value="2">Express - €10.00</option>
                        </select>
                      </div>

                      <h5 className="text-uppercase mb-3">Give code</h5>
                      <div className="mb-5">
                        <input
                          type="text"
                          id="form3Examplea2"
                          className="form-control form-control-lg"
                          placeholder="Enter your code"
                        />
                      </div>

                      <div className="d-flex justify-content-between mb-5">
                        <h5 className="text-uppercase">Total price</h5>
                        <h5>
                          €
                          {cartItems.reduce(
                            (sum, i) => sum + i.quantity * i.productPrice,
                            0
                          ) + 5}
                        </h5>
                      </div>

                      <button
                        type="button"
                        className="btn btn-dark btn-block btn-lg"
                      >
                        Checkout
                      </button>
                    </div>
                  </div>
                  {/* END RIGHT */}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Cart;
