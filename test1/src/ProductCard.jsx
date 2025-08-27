import React from "react";

function ProductCard({ product }) {
  return (
    <div
      style={{
        border: "1px solid #ccc",
        borderRadius: "8px",
        padding: "10px",
        textAlign: "center",
        boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
      }}
    >
      <img
        src={product.image}
        alt={product.title}
        style={{ width: "100px", height: "100px", objectFit: "contain" }}
      />
      <h3 style={{ fontSize: "14px", margin: "8px 0" }}>{product.title}</h3>
      <p style={{ fontWeight: "500", color: "#333" }}>${product.price}</p>
    </div>
  );
}

export default ProductCard;
