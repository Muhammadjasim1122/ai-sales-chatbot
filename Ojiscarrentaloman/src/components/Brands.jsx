import { useState, useEffect } from "react";
import { BsDashLg } from "react-icons/bs";
import { Link } from "react-router-dom";

import { Container } from "react-bootstrap";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import { brandToImage } from "../data/brandImages";
import "./brands.css";
import API_BASE_URL from "../config";

export default function Brands() {
  const [brands, setBrands] = useState([]);

  useEffect(() => {
    fetch(`${API_BASE_URL}/api/brands/getbrands`)
      .then((res) => res.json())
      .then((data) => {
        if (data.success && Array.isArray(data.data)) {
          setBrands(data.data);
        }
      })
      .catch(console.error);
  }, []);
  const responsive = {
    superLargeDesktop: {
      breakpoint: { max: 4000, min: 1280 },
      items: 7,
    },
    desktop: {
      breakpoint: { max: 1280, min: 992 },
      items: 6,
    },
    tablet: {
      breakpoint: { max: 992, min: 768 },
      items: 5,
    },
    landscapeMobile: {
      breakpoint: { max: 768, min: 576 },
      items: 4,
    },
    mobile: {
      breakpoint: { max: 576, min: 0 },
      items: 3,
    },
  };

  const isMobile = window.innerWidth < 768;

  return (
    <Container className="py-5">
      <div className="text-center">
        <h2 className="fw-bold text-center">
          {/* Drive the Dream: Dubai

’s Leading Car Rental with World-Class Brands */}
          Experience the Dream: Dubai

’s Premier Car Rental Featuring World-Class Brands
          <BsDashLg style={{ fontSize: "40px" }} />
        </h2>
      </div>

      <div className="carousel-wrapper mt-5">
        <Carousel
          responsive={responsive}
          infinite
          autoPlay
          keyBoardControl
          arrows={!isMobile}
          removeArrowOnDeviceType={["mobile", "tablet"]}
        >
          {brands.map((brand, idx) => (
            <Link
              key={idx}
              to={`/brand/${brand.title.toLowerCase()}`}
              className="text-decoration-none text-dark"
            >
              <div className="brand-box text-center">
                {brand.image && (
                  <img
                    src={brand.image}
                    alt={brand.title}
                    className="brand-img"
                  />
                )}
                <p className="fw-bold mt-3 mb-0 fontSize">
                  {brand.title.toUpperCase()} <br />
                </p>
              </div>
            </Link>
          ))}
        </Carousel>
      </div>
    </Container>
  );
}
