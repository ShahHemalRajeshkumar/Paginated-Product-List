import React from "react";

function SearchBar({ searchTerm, setSearchTerm, isMobile }) {
  return (
    <input
      type="text"
      placeholder="Search products..."
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
      style={{
        flex: isMobile ? "unset" : 1,
        width: "100%",
        boxSizing: "border-box",
        padding: "12px 16px",
        border: "2px solid #e0e0e0",
        borderRadius: "10px",
        fontSize: isMobile ? "14px" : "15px",
        outline: "none",
        backgroundColor: "#f9f9f9",
      }}
    />
  );
}

export default SearchBar;
