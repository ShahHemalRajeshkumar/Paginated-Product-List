import React from "react";

function SortDropdown({ sortOrder, setSortOrder, isMobile }) {
  return (
    <select
      value={sortOrder}
      onChange={(e) => setSortOrder(e.target.value)}
      style={{
        width: isMobile ? "100%" : "auto",
        padding: "12px 16px",
        border: "2px solid #e0e0e0",
        borderRadius: "10px",
        fontSize: isMobile ? "14px" : "15px",
        outline: "none",
        backgroundColor: "#f9f9f9",
        cursor: "pointer",
      }}
    >
      <option value="">Sort By</option>
      <option value="lowToHigh">Price: Low to High</option>
      <option value="highToLow">Price: High to Low</option>
    </select>
  );
}

export default SortDropdown;
