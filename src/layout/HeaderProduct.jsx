import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import { Link, useNavigate } from "react-router-dom";
import { useContext, useEffect, useState } from "react";
import { FaShoppingCart } from "react-icons/fa";
import axios from "axios";
import { Context } from "../components/CartContext";

function HeaderProduct() {
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const { cartCount, fetchCart } = useContext(Context);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      setIsLoggedIn(true);
      fetchCart();

      // gọi API lấy giỏ hàng
      axios
        .get("http://localhost:8080/api/cart", {
          headers: { Authorization: `Bearer ${token}` },
        })
        .catch((err) => {
          console.error("Error fetching cart:", err);
        });
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
    navigate("/login");
  };

  return (
    <Navbar expand="lg" className="bg-body-tertiary">
      <Container>
        <Navbar.Brand as={Link} to={"/"}>
          React-Bootstrap
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link as={Link} to={"/"}>
              Home
            </Nav.Link>

            {!isLoggedIn ? (
              <>
                <Nav.Link as={Link} to={"/register"}>
                  Register
                </Nav.Link>
                <Nav.Link as={Link} to={"/login"}>
                  Login
                </Nav.Link>
              </>
            ) : (
              <>
                <Nav.Link as={Link} to={"/profile"}>
                  Profile
                </Nav.Link>
                <Nav.Link onClick={handleLogout}>Logout</Nav.Link>
              </>
            )}
            <Nav.Link as={Link} to={"/cart"}>
              <FaShoppingCart size={18} style={{ marginRight: "5px" }} />
              Cart{" "}
              {cartCount > 0 && (
                <span className="badge bg-danger">{cartCount}</span>
              )}
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default HeaderProduct;
