import React from "react";

function ProductItem({ product, isMobile }) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: isMobile ? "column" : "row",
        justifyContent: "space-between",
        alignItems: isMobile ? "flex-start" : "center",
        backgroundColor: "#fff",
        border: "1px solid #e8e8e8",
        borderRadius: "12px",
        padding: isMobile ? "12px 14px" : "16px 20px",
        marginBottom: "12px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
        gap: isMobile ? "8px" : "0",
      }}
    >
      <div>
        <h4
          style={{
            fontSize: isMobile ? "14px" : "16px",
            fontWeight: "600",
            color: "#1a1a2e",
            marginBottom: "4px",
          }}
        >
          {product.title}
        </h4>
        <p style={{ fontSize: "13px", color: "#888", textTransform: "capitalize" }}>
          {product.category}
        </p>
      </div>
      <span
        style={{
          fontSize: isMobile ? "16px" : "18px",
          fontWeight: "700",
          color: "#4f46e5",
          whiteSpace: "nowrap",
        }}
      >
        ${product.price}
      </span>
    </div>
  );
}

export default ProductItem;
