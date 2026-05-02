import React, { useState, useRef, useEffect } from "react";
import SlickSlider from "react-slick";
const Slider = SlickSlider.default || SlickSlider;
import { useNavigate } from "react-router-dom";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const originalItems = [
  { id: "s1", name: "Black",  color: "#1a1a1a", url: "https://www.bhandarimarblecompany.com/wp-content/uploads/2024/05/Tobacco-black-marble-300x238.png" },
  { id: "s2", name: "White",  color: "#d6d6d6", url: "https://www.bhandarimarblecompany.com/wp-content/uploads/2024/05/Agaria-white-marble-300x229.png" },
  { id: "s3", name: "Brown",  color: "#7b4f2e", url: "https://www.bhandarimarblecompany.com/wp-content/uploads/2024/05/Brown-rainforest-marble-300x247.png" },
  { id: "s4", name: "Red",    color: "#b52a2a", url: "https://www.bhandarimarblecompany.com/wp-content/uploads/2024/05/Oman-red-marble-300x287.png" },
  { id: "s5", name: "Yellow", color: "#d4b400", url: "https://www.bhandarimarblecompany.com/wp-content/uploads/2024/05/jaisalmer-Yellow-marble-300x249.png" },
  { id: "s6", name: "Pink",   color: "#d4607a", url: "https://www.bhandarimarblecompany.com/wp-content/uploads/2024/05/Pink-marble-300x209.png" },
  { id: "s7", name: "Grey",   color: "#7a7a7a", url: "https://www.bhandarimarblecompany.com/wp-content/uploads/2024/05/Ardosia-black-marble-300x264.png" },
  { id: "s8", name: "Green",  color: "#2e7d32", url: "https://www.bhandarimarblecompany.com/wp-content/uploads/2024/05/Keshairya-green-marble-300x280.png" },
];

const IndianMarbleCarousel = () => {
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
        .indian-marble-section {
          background-color: #fdfbf8;
          padding: 100px 0 50px;
          text-align: center;
          overflow: hidden;
        }
        .indian-marble-section h2 {
          font-size: 40px;
          font-weight: 300;
          margin-bottom: 10px;
        }

        .indian-marble-slider {
          padding: 40px 0 20px;
        }

        /* Prevent slides spilling outside track */
        .indian-marble-slider .slick-list {
          overflow: hidden;
        }

        /* Dim & shrink side slides */
        .indian-marble-slider .slick-slide {
          transition: transform 0.5s ease, opacity 0.5s ease;
          transform: scale(0.84);
          opacity: 0.38;
        }
        .indian-marble-slider .slick-center {
          transform: scale(1.08);
          opacity: 1;
        }

        /* Image */
        .indian-marble-img {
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
        .indian-marble-slider .slick-center .indian-marble-img {
          box-shadow: 0 24px 60px rgba(0,0,0,0.18);
        }

        /* Slide inner padding so border-radius isn't clipped */
        .indian-marble-slide-inner {
          padding: 25px 8px;
        }

        /* Label — only visible on center slide */
        .indian-marble-label {
          margin-top: 16px;
          font-weight: 600;
          font-size: 16px;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          opacity: 0;
          transform: translateY(8px);
          transition: opacity 0.4s ease, transform 0.4s ease;
        }
        .indian-marble-slider .slick-center .indian-marble-label {
          opacity: 1;
          transform: translateY(0);
        }

        /* Arrows + dots row */
        .indian-marble-arrows-row {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 16px;
          margin-top: 20px;
        }
        .indian-marble-arrow-btn {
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
        .indian-marble-arrow-btn:hover {
          box-shadow: 0 10px 28px rgba(0,0,0,0.2);
          transform: scale(1.08);
        }

        /* Dots */
        .indian-marble-dots {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 8px;
          padding: 0;
          list-style: none;
          margin: 0;
          flex-wrap: wrap;
        }
        .indian-marble-dot-btn {
          border: none;
          padding: 0;
          cursor: pointer;
          border-radius: 50px;
          transition: width 0.35s ease, opacity 0.35s ease, box-shadow 0.35s ease, outline 0.35s ease;
          display: block;
        }

        /* View All button */
        .indian-marble-view-all-btn {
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
        .indian-marble-view-all-btn:hover {
          background: #a45040;
          color: white;
          border-color: #a45040;
        }

        /* Responsive */
        @media (max-width: 768px) {
          .indian-marble-img { height: 320px; }
          .indian-marble-section { padding: 80px 0 40px; }
          .indian-marble-section h2 { font-size: 32px; }
          .indian-marble-slider { padding: 0px 0 20px; }
          .indian-marble-arrows-row { margin-top: 0px; }
        }
      `}</style>

      <section className="indian-marble-section">
        <p style={{ color: "#a45040", letterSpacing: "4px", fontWeight: "bold", fontSize: "13px" }}>
          [ OUR PREMIUM SELECTION ]
        </p>
        <h2>Indian Marble Collection</h2>

        {/* Slider */}
        <div
          className="indian-marble-slider"
          style={{ visibility: slickReady ? "visible" : "hidden" }}
        >
          <Slider ref={sliderRef} {...settings}>
            {originalItems.map((item) => (
              <div key={item.id}>
                <div className="indian-marble-slide-inner">
                  <img
                    src={item.url}
                    alt={item.name}
                    className="indian-marble-img"
                    draggable="false"
                    onClick={() =>
                      navigate(`/category/Indian_Marble?category=${encodeURIComponent(item.name.trim())}`)
                    }
                  />
                  <div className="indian-marble-label">{item.name}</div>
                </div>
              </div>
            ))}
          </Slider>
        </div>

        {/* Arrows + Dots */}
        <div className="indian-marble-arrows-row">
          <button
            className="indian-marble-arrow-btn"
            aria-label="Previous"
            onClick={() => sliderRef.current?.slickPrev()}
          >
            ❮
          </button>

          <ul className="indian-marble-dots">
            {originalItems.map((item, i) => {
              const isActive = i === activeIndex;
              return (
                <li key={item.id}>
                  <button
                    className="indian-marble-dot-btn"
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
            className="indian-marble-arrow-btn"
            aria-label="Next"
            onClick={() => sliderRef.current?.slickNext()}
          >
            ❯
          </button>
        </div>

        {/* View All */}
        <div style={{ display: "flex", justifyContent: "center" }}>
          <button
            className="indian-marble-view-all-btn"
            onClick={() => navigate("/category/Indian_Marble")}
          >
            View All Marbles
          </button>
        </div>
      </section>
    </>
  );
};

export default IndianMarbleCarousel;