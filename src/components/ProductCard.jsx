import { UseCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

export default function ProductCard({ product }) {
  const { setCart } = UseCart();
  const navigate = useNavigate();

  function AddProductToCart(productToAdd) {
    fetch("http://localhost:3001/cart", {
      method: "POST",
      headers: {
        Accept: "application/json",
        "content-type": "application/json",
      },
      body: JSON.stringify(productToAdd),
    });
  }

 function handleAddToCart(event) {
  event.stopPropagation();

  fetch("http://localhost:3001/cart", {
    method: "POST",
    headers: {
      Accept: "application/json",
      "content-type": "application/json",
    },
    body: JSON.stringify(product),
  })
    .then((res) => res.json())
    .then((saved) => {
      setCart((prev) => [saved, ...prev]); // use what json-server actually saved
    });
}
  function handleCardClick() {
    navigate(`/product/${product.id}`);
  }

  return (
    <div
      key={product.id}
      className="card col-4 m-1"
      onClick={handleCardClick}
      style={{ cursor: "pointer" }}
    >
      <img src={product.image} className="card-img-top" alt="..." />
      <div className="card-body">
        <h5 className="card-title">{product.title}</h5>
        <p className="card-text">{product.description}</p>
        <p>{product.price}</p>
        <button onClick={handleAddToCart} className="btn btn-primary">
          Add to cart
        </button>
      </div>
    </div>
  );
}