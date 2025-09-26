import axios from "axios";
import { useContext, useEffect, useState } from "react";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import { Context } from "./CartContext";

function ListProduct() {
  const [listProduct, setListProduct] = useState([]);
  const { addToCart } = useContext(Context);

  useEffect(() => {
    axios
      .get("http://localhost:8080/api/products/search?page=0&size=10")
      .then((res) => {
        setListProduct(res.data.content || []); // nếu backend trả về dạng Page
        console.log(res.data);
      })
      .catch((err) => {
        console.error(err);
      });
  }, []);


  return (
    <div className="container mt-4">
      <Row>
        {listProduct.map((product) => (
          <Col md={3} key={product.id} className="mb-4">
            <Card style={{ width: "18rem" }}>
              {/* <Card.Img
                variant="top"
                src={product.image || "https://via.placeholder.com/150"}
              /> */}
              <Card.Body>
                <Card.Title>{product.productName}</Card.Title>
                <Card.Text>Giá: {product.price} VNĐ</Card.Text>
                <Button
                  variant="primary"
                  onClick={() => addToCart(product.id, 1)}
                >
                  Add to Cart
                </Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
}

export default ListProduct;
