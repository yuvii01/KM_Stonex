import React, { useState, useRef, useEffect } from "react";
import SlickSlider from "react-slick";
const Slider = SlickSlider.default || SlickSlider;
import { useNavigate } from "react-router-dom";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const originalItems = [
  { id: "s1",  name: "Black",      color: "#1a1a1a", url: "/home_prod/black.png" },
  { id: "s2",  name: "White",      color: "#d6d6d6", url: "/home_prod/white.png" },
  { id: "s3",  name: "Gold",       color: "#c9a84c", url: "/home_prod/gold.png" },
  { id: "s4",  name: "Blue",       color: "#2a5fa5", url: "/home_prod/blue.png" },
  { id: "s5",  name: "Brown",      color: "#7b4f2e", url: "/home_prod/brown.png" },
  { id: "s6",  name: "Red",        color: "#b52a2a", url: "/home_prod/red.png" },
  { id: "s7",  name: "Multicolor", color: "#9b59b6", url: "https://www.regattagranitesindia.com/wp-content/uploads/2016/05/Classic-Paradiso-Swatch.webp" },
  { id: "s8",  name: "Yellow",     color: "#d4b400", url: "https://www.regattagranitesindia.com/wp-content/uploads/2026/02/Malwada-yellow-granite.webp" },
  { id: "s9",  name: "Pink",       color: "#d4607a", url: "https://www.regattagranitesindia.com/wp-content/uploads/2026/02/Strawberry-pink-granite.webp" },
  { id: "s10", name: "Grey",       color: "#7a7a7a", url: "https://www.regattagranitesindia.com/wp-content/uploads/2026/02/Steel-grey-granite.webp" },
  { id: "s11", name: "Green",      color: "#2e7d32", url: "/home_prod/green.png" },
  { id: "s12", name: "Orange",     color: "#e07b2a", url: "https://www.regattagranitesindia.com/wp-content/uploads/2026/02/Onida-orange-granite.webp" },
  { id: "s13", name: "Cream",      color: "#c8a97e", url: "https://www.regattagranitesindia.com/wp-content/uploads/2026/02/Bahama-ivory-granite.webp" },
];

const GraniteCarousel = () => {
  const navigate = useNavigate();
  const sliderRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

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
    dots: false,         // we render our own dots below
    arrows: false,       // we render our own arrows below so they are NEVER hidden on any breakpoint
    autoplay: true,      // enable autoplay
    autoplaySpeed: 3000, // slide every 3 seconds (change to your preference)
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
        .granite-section {
          background-color: #fdfbf8;
          padding: 100px 0 50px;
          text-align: center;
          overflow: hidden;
        }

        .granite-section h2 {
          font-size: 40px;
          margin-bottom: 10px;
        }
        /* Extra vertical padding so scaled cards aren't clipped */
        .slider-container {
          padding: 40px 0 20px;
        }

        /* Dim & shrink side slides */
        .slider-container .slick-slide {
          transition: transform 0.5s ease, opacity 0.5s ease;
          transform: scale(0.84);
          opacity: 0.38;
        }
        .slider-container .slick-center {
          transform: scale(1.08);
          opacity: 1;
        }

        /* ── Image: fully rounded on ALL corners ── */
        .granite-img {
          width: 100%;
          height: 420px;
          object-fit: cover;
          border-radius: 24px;          /* uniform on every corner */
          box-shadow: 0 16px 48px rgba(0,0,0,0.12);
          display: block;
          user-select: none;
          cursor: pointer;
          transition: box-shadow 0.4s ease;
        }

        @media (max-width: 768px) {
          .granite-img {
            height: 320px;
          }
          .granite-section {
            padding: 80px 0 40px;
          }
          .granite-section h2{
            font-size: 32px;
           
          }
            .slider-container {
          padding: 0px 0 20px;
        }
          .granite-arrows-row {
            margin-top: 0px;
      }
        }
        .slider-container .slick-center .granite-img {
          box-shadow: 0 24px 60px rgba(0,0,0,0.18);
        }

        /* Slide wrapper padding so border-radius isn't clipped by overflow */
        .granite-slide-inner {
          padding: 25px 8px;
        }

        /* Label — only visible on center slide */
        .granite-label {
          margin-top: 16px;
          font-weight: 600;
          font-size: 16px;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          opacity: 0;
          transform: translateY(8px);
          transition: opacity 0.4s ease, transform 0.4s ease;
        }
        .slider-container .slick-center .granite-label {
          opacity: 1;
          transform: translateY(0);
        }

        /* Custom arrows — always visible on all screen sizes */
        .granite-arrows-row {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 16px;
          margin-top: 20px;
        }
        .granite-arrow-btn {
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
        .granite-arrow-btn:hover {
          box-shadow: 0 10px 28px rgba(0,0,0,0.2);
          transform: scale(1.08);
        }

        /* ── Custom dots row ── */
        .granite-dots {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 8px;
          padding: 0;
          list-style: none;
          margin: 0;
          flex-wrap: wrap;
        }
        .granite-dot-btn {
          border: none;
          padding: 0;
          cursor: pointer;
          border-radius: 50px;
          transition: width 0.35s ease, opacity 0.35s ease, box-shadow 0.35s ease, outline 0.35s ease;
          display: block;
        }

        /* View All */
        .granite-view-all-btn {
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
        .granite-view-all-btn:hover {
          background: #a45040;
          color: white;
          border-color: #a45040;
        }
      `}</style>

      <section className="granite-section">
        <p style={{ color: "#a45040", letterSpacing: "4px", fontWeight: "bold", fontSize: "13px" }}>
          [ OUR PREMIUM SELECTION ]
        </p>
        <h2 style={{ fontWeight: "300" }}>
          Exquisite Granite Collection
        </h2>

        {/* ── Slider ── */}
        <div className="slider-container">
          <Slider ref={sliderRef} {...settings}>
            {originalItems.map((item) => (
              <div key={item.id}>
                <div className="granite-slide-inner">
                  <img
                    src={item.url}
                    alt={item.name}
                    loading="eager"
                    className="granite-img"
                    draggable="false"
                    onClick={() =>
                      navigate(`/category/granite?category=${encodeURIComponent(item.name.trim())}`)
                    }
                  />
                  <div className="granite-label">{item.name}</div>
                </div>
              </div>
            ))}
          </Slider>
        </div>

        {/* ── Custom arrows — always visible on all screen sizes ── */}
        <div className="granite-arrows-row">
          <button
            className="granite-arrow-btn"
            aria-label="Previous"
            onClick={() => sliderRef.current?.slickPrev()}
          >
            ❮
          </button>

          {/* ── Custom clickable colored dots ── */}
          <ul className="granite-dots">
            {originalItems.map((item, i) => {
              const isActive = i === activeIndex;
              return (
                <li key={item.id}>
                  <button
                    className="granite-dot-btn"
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
            className="granite-arrow-btn"
            aria-label="Next"
            onClick={() => sliderRef.current?.slickNext()}
          >
            ❯
          </button>
        </div>

        {/* ── View All ── */}
        <div style={{ display: "flex", justifyContent: "center" }}>
          <button
            className="granite-view-all-btn"
            onClick={() => navigate("/category/granite")}
          >
            View All Granites
          </button>
        </div>
      </section>
    </>
  );
};

export default GraniteCarousel;
