import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products/" + id)
      .then(res => res.json())
      .then(data => setProduct(data))
      .catch(() => {});
  }, [id]);

  if (!product) return <h2 style={{ textAlign: "center" }}>Loading...</h2>;

  return (
    <div style={{ padding: "20px", maxWidth: "800px", margin: "0 auto" }}>
      <Link to="/" style={{ textDecoration: "none", color: "blue" }}>
        ← Back to Products
      </Link>
      <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
        <img
          src={product.image}
          alt={product.title}
          style={{ width: "250px", height: "250px", objectFit: "contain" }}
        />
        <div>
          <h2>{product.title}</h2>
          <p style={{ fontSize: "18px", color: "#555" }}>{product.description}</p>
          <h3 style={{ color: "green" }}>${product.price}</h3>
          <p>Category: {product.category}</p>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;
