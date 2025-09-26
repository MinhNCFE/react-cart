import { Route, Routes } from "react-router-dom";
import "./App.css";
import HeaderProduct from "./layout/HeaderProduct";
import ListProduct from "./components/ListProduct";
import Register from "./components/Register";
import Default from "./layout/Default";
import Login from "./components/Login";
import Cart from "./components/Cart";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Default />}>
          <Route index element={<ListProduct />} />
          <Route path="/cart" element={<Cart />} />
        </Route>      
        <Route path="register" element={<Register />} />
        <Route path="login" element={<Login />}></Route>
      </Routes>
    </>
  );
}

export default App;
