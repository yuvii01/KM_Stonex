import React, { useState, useRef, useEffect } from "react";
import SlickSlider from "react-slick";
const Slider = SlickSlider.default || SlickSlider;
import { useNavigate } from "react-router-dom";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const originalItems = [
  { id: "s1", name: "Black",  color: "#1a1a1a", url: "/marble/black.png" },
  { id: "s2", name: "White",  color: "#d6d6d6", url: "/marble/white.png" },
  { id: "s4", name: "Beige",  color: "#c8a97e", url: "/marble/beige.png" },
  { id: "s5", name: "Brown",  color: "#7b4f2e", url: "/marble/brown.png" },
  { id: "s6", name: "Red",    color: "#b52a2a", url: "https://www.bhandarimarblecompany.com/wp-content/uploads/2024/05/Cheery-red-marble-300x297.png" },
  { id: "s8", name: "Yellow", color: "#d4b400", url: "/marble/yellow.png" },
  { id: "s9", name: "Pink",   color: "#d4607a", url: "/marble/pink.png" },
  { id: "s10", name: "Grey",  color: "#7a7a7a", url: "/marble/grey.png" },
  { id: "s11", name: "Green", color: "#2e7d32", url: "/marble/green.png" },
];

const MarbleCarousel = () => {
  const navigate = useNavigate();
  const sliderRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [slickReady, setSlickReady] = useState(false);

  useEffect(() => {
  // Small delay lets DOM paint first, then force recalculation
  const timer = setTimeout(() => {
    window.dispatchEvent(new Event('resize'));
  }, 100);
  return () => clearTimeout(timer);
}, []);

  const settings = {
    className: "center",
    centerMode: true,
    infinite: true,
    centerPadding: "180px",
    slidesToShow: 3,
    speed: 500,
    dots: false,
    arrows: false,
    autoplay: true,
    autoplaySpeed: 3000,
    pauseOnHover: true,
    onInit: () => setSlickReady(true),
    beforeChange: (_cur, next) => setActiveIndex(next),
    responsive: [
      { breakpoint: 1280, settings: { centerPadding: "100px", slidesToShow: 3 } },
      { breakpoint: 1024, settings: { centerPadding: "60px",  slidesToShow: 3 } },
      { breakpoint: 768,  settings: { centerPadding: "60px",  slidesToShow: 1 } },
      { breakpoint: 480,  settings: { centerPadding: "30px",  slidesToShow: 1 } },
    ],
  };

  return (
    <>
      <style>{`
        .marble-section {
          background-color: #fdfbf8;
          padding: 100px 0 50px;
          text-align: center;
          overflow: hidden;
        }
        .marble-section h2 {
          font-size: 40px;
          margin-bottom: 10px;
          font-weight: 300;
        }

        .marble-slider-container {
          padding: 40px 0 20px;
        }

        /* Dim & shrink side slides */
        .marble-slider-container .slick-slide {
          transition: transform 0.5s ease, opacity 0.5s ease;
          transform: scale(0.84);
          opacity: 0.38;
        }
        .marble-slider-container .slick-center {
          transform: scale(1.08);
          opacity: 1;
        }

        /* Prevent slides spilling outside track boundary */
        .marble-slider-container .slick-list {
          overflow: hidden;
        }

        /* Image */
        .marble-img {
          width: 100%;
          height: 420px;
          object-fit: cover;
          border-radius: 24px;
          box-shadow: 0 16px 48px rgba(0,0,0,0.12);
          display: block;
          user-select: none;
          cursor: pointer;
          transition: box-shadow 0.4s ease;
        }
        .marble-slider-container .slick-center .marble-img {
          box-shadow: 0 24px 60px rgba(0,0,0,0.18);
        }

        /* Slide inner padding so border-radius isn't clipped */
        .marble-slide-inner {
          padding: 25px 8px;
        }

        /* Label — only visible on center slide */
        .marble-label {
          margin-top: 16px;
          font-weight: 600;
          font-size: 16px;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          opacity: 0;
          transform: translateY(8px);
          transition: opacity 0.4s ease, transform 0.4s ease;
        }
        .marble-slider-container .slick-center .marble-label {
          opacity: 1;
          transform: translateY(0);
        }

        /* Arrows row */
        .marble-arrows-row {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 16px;
          margin-top: 20px;
        }
        .marble-arrow-btn {
          width: 46px;
          height: 46px;
          border-radius: 50%;
          background: white;
          border: none;
          cursor: pointer;
          box-shadow: 0 6px 18px rgba(0,0,0,0.12);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 18px;
          color: #555;
          transition: box-shadow 0.2s ease, transform 0.2s ease;
          flex-shrink: 0;
        }
        .marble-arrow-btn:hover {
          box-shadow: 0 10px 28px rgba(0,0,0,0.2);
          transform: scale(1.08);
        }

        /* Dots row */
        .marble-dots {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 8px;
          padding: 0;
          list-style: none;
          margin: 0;
          flex-wrap: wrap;
        }
        .marble-dot-btn {
          border: none;
          padding: 0;
          cursor: pointer;
          border-radius: 50px;
          transition: width 0.35s ease, opacity 0.35s ease, box-shadow 0.35s ease, outline 0.35s ease;
          display: block;
        }

        /* View All button */
        .marble-view-all-btn {
          margin-top: 36px;
          padding: 14px 32px;
          font-size: 17px;
          border-radius: 8px;
          border: 2px solid #ddd;
          background: transparent;
          color: #a45040;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          outline: none;
        }
        .marble-view-all-btn:hover {
          background: #a45040;
          color: white;
          border-color: #a45040;
        }

        /* Responsive */
        @media (max-width: 768px) {
          .marble-img { height: 320px; }
          .marble-section { padding: 80px 0 40px; }
          .marble-section h2 { font-size: 32px; }
          .marble-slider-container { padding: 0px 0 20px; }
          .marble-arrows-row { margin-top: 0px; }
        }
      `}</style>

      <section className="marble-section">
        <p style={{ color: "#a45040", letterSpacing: "4px", fontWeight: "bold", fontSize: "13px" }}>
          [ OUR PREMIUM SELECTION ]
        </p>
        <h2>Imported Marble Collection</h2>

        {/* Slider */}
        <div
          className="marble-slider-container"
          style={{ visibility: slickReady ? "visible" : "hidden" }}
        >
          <Slider ref={sliderRef} {...settings}>
            {originalItems.map((item) => (
              <div key={item.id}>
                <div className="marble-slide-inner">
                  <img
                    src={item.url}
                    alt={item.name}
                    className="marble-img"
                    draggable="false"
                    onClick={() =>
                      navigate(`/category/Imported_Marble?category=${encodeURIComponent(item.name.trim())}`)
                    }
                  />
                  <div className="marble-label">{item.name}</div>
                </div>
              </div>
            ))}
          </Slider>
        </div>

        {/* Arrows + Dots row */}
        <div className="marble-arrows-row">
          <button
            className="marble-arrow-btn"
            aria-label="Previous"
            onClick={() => sliderRef.current?.slickPrev()}
          >
            ❮
          </button>

          <ul className="marble-dots">
            {originalItems.map((item, i) => {
              const isActive = i === activeIndex;
              return (
                <li key={item.id}>
                  <button
                    className="marble-dot-btn"
                    aria-label={`Go to ${item.name}`}
                    onClick={() => sliderRef.current?.slickGoTo(i)}
                    style={{
                      width:         isActive ? "30px" : "12px",
                      height:        "12px",
                      background:    item.color,
                      opacity:       isActive ? 1 : 0.45,
                      outline:       isActive ? `2px solid ${item.color}` : "2px solid transparent",
                      outlineOffset: "2px",
                      boxShadow:     isActive ? `0 2px 10px ${item.color}88` : "none",
                    }}
                  />
                </li>
              );
            })}
          </ul>

          <button
            className="marble-arrow-btn"
            aria-label="Next"
            onClick={() => sliderRef.current?.slickNext()}
          >
            ❯
          </button>
        </div>

        {/* View All */}
        <div style={{ display: "flex", justifyContent: "center" }}>
          <button
            className="marble-view-all-btn"
            onClick={() => navigate("/category/Imported_Marble")}
          >
            View All Imported Marbles
          </button>
        </div>
      </section>
    </>
  );
};

export default MarbleCarousel;