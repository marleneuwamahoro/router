import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Cart from "./components/Cart";
import Login from "./components/Login";
import ProductList from "./components/ProductList";
import Product from "./pages/Product";
import { CartProvider } from "./context/CartContext";
import { ProductProvider } from "./context/ProductContext";

function App() {
  return (
    <BrowserRouter>
      <ProductProvider>
        <CartProvider>
          <div className="container">
            <Login />
            <div className="content">
              <Routes>
                <Route path="/" element={<><ProductList /><Cart /></>} />
                <Route path="/product/:id" element={<Product />} />
              </Routes>
            </div>
          </div>
        </CartProvider>
      </ProductProvider>
    </BrowserRouter>
  );
}

export default App;