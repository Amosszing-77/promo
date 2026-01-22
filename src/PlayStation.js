import React, { useState, useEffect, useRef } from "react";
import "./PlayStation.css";
import { ps5LimitedEditions } from "./pcdata";

function PlayStation() {
  const items = ps5LimitedEditions;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const carouselRef = useRef(null);

  // Get visible items for the carousel
  const getVisibleItems = () => {
    const totalItems = items.length;
    const visibleIndices = [];

    for (let i = -2; i <= 2; i++) {
      let index = currentIndex + i;
      if (index < 0) index = totalItems + index;
      if (index >= totalItems) index = index % totalItems;
      visibleIndices.push({
        itemIndex: index,
        positionIndex: i + 2, // 0-4 for positions
      });
    }

    return visibleIndices;
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? items.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === items.length - 1 ? 0 : prev + 1));
  };

  useEffect(() => {
    const interval = setInterval(() => {
      handleNext();
    }, 5000);

    return () => clearInterval(interval);
  }, [currentIndex]);

  const handleCardClick = (itemIndex, positionIndex) => {
    // positionIndex: 0=far-left, 1=left, 2=center, 3=right, 4=far-right
    const positions = ["far-left", "left", "center", "right", "far-right"];
    const position = positions[positionIndex];

    if (position === "left") {
      handlePrev();
    } else if (position === "right") {
      handleNext();
    } else if (position === "far-left") {
      setCurrentIndex((prev) =>
        prev - 2 < 0 ? items.length + (prev - 2) : prev - 2,
      );
    } else if (position === "far-right") {
      setCurrentIndex((prev) =>
        prev + 2 >= items.length ? (prev + 2) % items.length : prev + 2,
      );
    } else if (position === "center") {
      // Center card is already focused, do nothing
      return;
    }
  };

  const handleMouseDown = (e) => {
    if (e.button !== 0) return; // Only left mouse button
    setIsDragging(true);
    setStartX(e.pageX - (carouselRef.current?.offsetLeft || 0));
    setScrollLeft(carouselRef.current?.scrollLeft || 0);
    document.body.style.cursor = "grabbing";
  };

  const handleMouseLeave = () => {
    if (isDragging) {
      setIsDragging(false);
      document.body.style.cursor = "";
    }
  };

  const handleMouseUp = () => {
    if (isDragging) {
      setIsDragging(false);
      document.body.style.cursor = "";

      // Calculate if we should change index based on drag distance
      const dragDistance = Math.abs(
        startX - (carouselRef.current?.offsetLeft || 0),
      );
      if (dragDistance > 50) {
        if (dragDistance > 0) {
          handlePrev();
        } else {
          handleNext();
        }
      }
    }
  };

  const handleMouseMove = (e) => {
    if (!isDragging || !carouselRef.current) return;
    e.preventDefault();
    const x = e.pageX - carouselRef.current.offsetLeft;
    const walk = (x - startX) * 2;
    carouselRef.current.scrollLeft = scrollLeft - walk;
  };

  return (
    <section className="cod-ps5-section">
      <div className="cod-ps5-header">
        <h2 className="cod-section-title">
          <span className="cod-section-title-main">LIMITED EDITION</span>
          <span className="cod-section-title-accent">PLAYSTATION 5</span>
        </h2>
        <p className="cod-section-subtitle">
          Exclusive collector editions - Each one a masterpiece
        </p>
      </div>

      <div className="cod-carousel-container">
        <button
          className="cod-carousel-nav cod-carousel-prev"
          onClick={handlePrev}
          aria-label="Previous"
        >
          <span className="cod-nav-arrow">◀</span>
        </button>

        <div className="cod-carousel-wrapper">
          <div
            className="cod-ps5-carousel"
            ref={carouselRef}
            onMouseDown={handleMouseDown}
            onMouseLeave={handleMouseLeave}
            onMouseUp={handleMouseUp}
            onMouseMove={handleMouseMove}
          >
            {getVisibleItems().map(({ itemIndex, positionIndex }) => {
              const item = items[itemIndex];
              const isCenter = positionIndex === 2;
              const positions = [
                "far-left",
                "left",
                "center",
                "right",
                "far-right",
              ];
              const positionClass = positions[positionIndex];

              return (
                <div
                  key={`${item.id}-${itemIndex}-${positionIndex}`}
                  className={`cod-ps5-card ${positionClass}`}
                  onClick={() => handleCardClick(itemIndex, positionIndex)}
                  data-position={positionClass}
                >
                  <div className="cod-ps5-image-container">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="cod-ps5-image"
                      loading="lazy"
                    />
                    <div className="cod-ps5-glow"></div>

                    {!item.available && (
                      <div className="cod-ps5-soldout">
                        <span>SOLD OUT</span>
                      </div>
                    )}
                  </div>

                  {isCenter ? (
                    <div className="cod-ps5-details">
                      <div className="cod-ps5-header">
                        <span className="cod-ps5-edition">{item.edition}</span>
                        <h3 className="cod-ps5-name">{item.name}</h3>
                      </div>

                      <p className="cod-ps5-description">{item.description}</p>

                      <div className="cod-ps5-features">
                        {item.features.map((feature, idx) => (
                          <div key={idx} className="cod-ps5-feature">
                            <span className="cod-feature-icon">✓</span>
                            <span>{feature}</span>
                          </div>
                        ))}
                      </div>

                      <div className="cod-ps5-footer">
                        <div className="cod-ps5-price">
                          <span className="cod-price-label">PRICE</span>
                          <span className="cod-price-value">${item.price}</span>
                        </div>

                        <button
                          className={`cod-ps5-buy ${!item.available ? "disabled" : ""}`}
                          disabled={!item.available}
                        >
                          {item.available ? "PRE-ORDER NOW" : "NOTIFY ME"}
                          <span className="cod-buy-icon">➤</span>
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="cod-ps5-preview">
                      <span className="cod-preview-name">{item.name}</span>
                      <span className="cod-preview-price">${item.price}</span>
                      <div className="cod-preview-hint">Click to focus</div>
                    </div>
                  )}

                  {!isCenter && (
                    <div
                      className={`cod-side-arrow ${positionIndex < 2 ? "left-arrow" : "right-arrow"}`}
                    >
                      {positionIndex < 2 ? "◀" : "▶"}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <button
          className="cod-carousel-nav cod-carousel-next"
          onClick={handleNext}
          aria-label="Next"
        >
          <span className="cod-nav-arrow">▶</span>
        </button>
      </div>

      {/* Indicators */}
      <div className="cod-carousel-indicators">
        {items.map((_, index) => (
          <button
            key={index}
            className={`cod-indicator ${index === currentIndex ? "active" : ""}`}
            onClick={() => setCurrentIndex(index)}
            aria-label={`Go to item ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}

export default PlayStation;
