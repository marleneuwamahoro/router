import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { UseCart } from "../context/CartContext";

export default function Product() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { cart, setCart } = UseCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  // IDs from db.json are strings — compare as strings
  const isInCart = cart.some((item) => String(item.id) === String(id));

  useEffect(() => {
    fetch(`https://mockerjson.xyz/api/v1/products/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setProduct(data.data ?? data);
        setLoading(false);
      });
  }, [id]);

  function handleAddToCart() {
    if (isInCart) return;

    // POST to json-server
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
        // Use the object json-server returns (has the real persisted id)
        setCart((prev) => [saved, ...prev]);
      });
  }

  if (loading) return <p className="m-3">Loading product...</p>;
  if (!product) return <p className="m-3">Product not found.</p>;

  return (
    <div className="product-detail m-3">
      <button className="btn btn-secondary mb-3" onClick={() => navigate(-1)}>
        ← Back
      </button>

      <div className="row">
        <div className="col-5">
          <img src={product.image} alt={product.title} className="img-fluid rounded" />
        </div>

        <div className="col-7">
          <h2>{product.title}</h2>
          <p className="text-muted">{product.description}</p>
          <h4 className="mb-3">${product.price}</h4>

          <button
            className={`btn ${isInCart ? "btn-success" : "btn-primary"} me-2`}
            onClick={handleAddToCart}
            disabled={isInCart}
          >
            {isInCart ? "✓ Already in Cart" : "Add to Cart"}
          </button>

          {isInCart && (
            <button className="btn btn-outline-secondary" onClick={() => navigate("/")}>
              View Cart
            </button>
          )}
        </div>
      </div>

      {cart.length > 0 && (
        <div className="mt-5">
          <h5>🛒 Your Cart ({cart.length} items)</h5>
          <ul className="list-group">
            {cart.map((item, index) => (
              <li
                key={index}
                className={`list-group-item d-flex justify-content-between ${
                  String(item.id) === String(id) ? "list-group-item-success" : ""
                }`}
              >
                <span>{item.title}</span>
                <span>${item.price}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}