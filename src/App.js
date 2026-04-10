import React, { useEffect, useState } from "react";
import SearchBar from "./Components/SearchBar";
import SortDropdown from "./Components/SortDropdown";
import ResetButton from "./Components/ResetButton";
import ProductList from "./Components/ProductList";
import Pagination from "./Components/Pagination";

function App() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOrder, setSortOrder] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 600);

  const itemsPerPage = 5;

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 600);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    fetch(process.env.REACT_APP_API_URL)
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setFilteredProducts(data);
      })
      .catch((err) => console.log(err));
  }, []);

  useEffect(() => {
    let updatedProducts = [...products];
    updatedProducts = updatedProducts.filter((product) =>
      product.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
    if (sortOrder === "lowToHigh") {
      updatedProducts.sort((a, b) => a.price - b.price);
    } else if (sortOrder === "highToLow") {
      updatedProducts.sort((a, b) => b.price - a.price);
    }
    setFilteredProducts(updatedProducts);
    setCurrentPage(1);
  }, [searchTerm, sortOrder, products]);

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentProducts = filteredProducts.slice(indexOfFirstItem, indexOfLastItem);

  const handleReset = () => {
    setSearchTerm("");
    setSortOrder("");
    setFilteredProducts(products);
    setCurrentPage(1);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#f0f2f5",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        padding: isMobile ? "16px 10px" : "40px 16px",
      }}
    >
      <div
        style={{
          maxWidth: "800px",
          margin: "0 auto",
          backgroundColor: "#fff",
          borderRadius: "16px",
          padding: isMobile ? "16px" : "32px",
          boxShadow: "0 4px 24px rgba(0,0,0,0.1)",
        }}
      >
        <h2
          style={{
            fontSize: isMobile ? "22px" : "28px",
            fontWeight: "700",
            color: "#1a1a2e",
            marginBottom: "20px",
            paddingBottom: "12px",
            borderBottom: "3px solid #4f46e5",
          }}
        >
          Product List
        </h2>

        <div
          style={{
            display: "flex",
            flexDirection: isMobile ? "column" : "row",
            gap: "12px",
            marginBottom: "20px",
          }}
        >
          <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} isMobile={isMobile} />
          <SortDropdown sortOrder={sortOrder} setSortOrder={setSortOrder} isMobile={isMobile} />
          <ResetButton onReset={handleReset} isMobile={isMobile} />
        </div>

        <ProductList products={currentProducts} isMobile={isMobile} />
        <Pagination
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          totalItems={filteredProducts.length}
          itemsPerPage={itemsPerPage}
          isMobile={isMobile}
        />
      </div>
    </div>
  );
}

export default App;
