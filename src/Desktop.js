import { useState } from "react";
import "./Desktop.css";
import { gamingProducts, categories } from "./pcdata";

function Desktop() {
  const [products] = useState(gamingProducts);
  const [filteredProducts, setFilteredProducts] = useState(gamingProducts);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [itemsPerPage] = useState(5);

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentProducts = filteredProducts.slice(
    indexOfFirstItem,
    indexOfLastItem,
  );

  const handleCategoryFilter = (category) => {
    setSelectedCategory(category);
    setCurrentPage(1);

    if (category === "All") {
      setFilteredProducts(gamingProducts);
    } else {
      setFilteredProducts(
        gamingProducts.filter((product) => product.category === category),
      );
    }
  };

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    const productsSection = document.querySelector(".cod-products-section");
    if (productsSection) {
      productsSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <section className="cod-products-section">
        <div className="cod-products-header">
          <h2 className="cod-section-title">
            <span className="cod-section-title-main">HIGH-END</span>
            <span className="cod-section-title-accent">TACTICAL GEAR</span>
          </h2>
          <p className="cod-section-subtitle">
            Engineered for maximum performance and precision
          </p>
        </div>

        {/* Category Filter */}
        <div className="cod-category-filter">
          {categories.map((category) => (
            <button
              key={category}
              className={`cod-category-btn ${selectedCategory === category ? "active" : ""}`}
              onClick={() => handleCategoryFilter(category)}
            >
              {category}
              {selectedCategory === category && (
                <span className="cod-category-indicator"></span>
              )}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="cod-products-grid">
          {currentProducts.map((product) => (
            <div key={product.id} className="cod-product-card">
              <div className="cod-product-image-container">
                <img
                  src={product.image}
                  alt={product.name}
                  className="cod-product-image"
                />
                {product.featured && (
                  <span className="cod-product-badge">FEATURED</span>
                )}
              </div>

              <div className="cod-product-info">
                <span className="cod-product-category">{product.category}</span>
                <h3 className="cod-product-name">{product.name}</h3>
                <p className="cod-product-specs">{product.specs}</p>

                <div className="cod-product-footer">
                  <div className="cod-product-price">
                    <span className="cod-price-currency">$</span>
                    <span className="cod-price-amount">{product.price}</span>
                  </div>

                  <div className="cod-product-meta">
                    <div className="cod-rating">
                      {"★".repeat(Math.floor(product.rating))}
                      <span className="cod-rating-count">
                        ({product.rating})
                      </span>
                    </div>
                    <div className="cod-stock-status">
                      {product.stock > 10 ? "In Stock" : "Limited"}
                    </div>
                  </div>
                </div>

                <button className="cod-add-to-cart">
                  ADD TO LOADOUT
                  <span className="cod-cart-icon">+</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        <div className="cod-pagination">
          <button
            className="cod-page-btn"
            disabled={currentPage === 1}
            onClick={() => handlePageChange(currentPage - 1)}
          >
            ← PREV
          </button>

          <div className="cod-page-numbers">
            {Array.from(
              { length: Math.ceil(filteredProducts.length / itemsPerPage) },
              (_, i) => i + 1,
            )
              .slice(
                Math.max(0, currentPage - 3),
                Math.min(
                  currentPage + 2,
                  Math.ceil(filteredProducts.length / itemsPerPage),
                ),
              )
              .map((page) => (
                <button
                  key={page}
                  className={`cod-page-number ${currentPage === page ? "active" : ""}`}
                  onClick={() => handlePageChange(page)}
                >
                  {page}
                </button>
              ))}
          </div>

          <button
            className="cod-page-btn"
            disabled={
              currentPage === Math.ceil(filteredProducts.length / itemsPerPage)
            }
            onClick={() => handlePageChange(currentPage + 1)}
          >
            NEXT →
          </button>
        </div>
      </section>
    </>
  );
}

export default Desktop;
