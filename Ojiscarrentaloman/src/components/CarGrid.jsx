import React, { useState, useEffect } from "react";
import { BsDashLg } from "react-icons/bs";
import { Container } from "react-bootstrap";
import CarBadge from "./CarBadge";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

export default function CarGrid({ cars, head1, type }) {
  const [cardsPerView, setCardsPerView] = useState(4);
  const [startIndex, setStartIndex] = useState(0);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  const navigate = useNavigate();

  // useEffect(() => {
  //   const handleResize = () => {
  //     setWindowWidth(window.innerWidth);
  //     if (window.innerWidth > 1370) setCardsPerView(4);
  //     else if (window.innerWidth > 1024) setCardsPerView(3);
  //     else if (window.innerWidth > 768) setCardsPerView(2);
  //     else setCardsPerView(1);
  //   };

  //   handleResize();
  //   window.addEventListener("resize", handleResize);
  //   return () => window.removeEventListener("resize", handleResize);
  // }, []);

  // Resize effect
  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
      if (window.innerWidth > 1370) setCardsPerView(3);
      else if (window.innerWidth > 1024) setCardsPerView(3);
      else if (window.innerWidth > 768) setCardsPerView(2);
      else setCardsPerView(1);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    let interval;
    if (cardsPerView === 1 && cars.length > 1) {
      interval = setInterval(() => {
        nextSlide();
      }, 3000);
    }
    return () => clearInterval(interval);
  }, [cardsPerView, cars.length, startIndex]);

  const visibleCards =
    cars.length <= cardsPerView
      ? cars
      : Array.from({ length: cardsPerView }, (_, i) => {
        const index = (startIndex + i) % cars.length;
        return cars[index];
      });

  const nextSlide = () => {
    setStartIndex((prevIndex) => (prevIndex + 1) % cars.length);
  };

  const prevSlide = () => {
    setStartIndex((prevIndex) => (prevIndex - 1 + cars.length) % cars.length);
  };

  // const shouldShowArrows = cars.length > cardsPerView;
  const shouldShowArrows =
    (cardsPerView === 2 || cardsPerView === 3) && cars.length > cardsPerView;

  return (
    <>
      <Container
        fluid
        className="py-5 px-0"
        style={{ backgroundColor: "#f8f9fa" }}
      >
        <div className="container-fluid px-md-5"  >
          <div className="position-relative mb-5">
            <h2
              className="fw-bold text-center w-100 m-0"
              style={{ fontSize: "2rem" }}
            >
              {head1} <BsDashLg style={{ fontSize: "40px" }} />
            </h2>

            {shouldShowArrows && (
              <div className="position-absolute end-0 topOfArrow translate-middle-y d-flex">
                <button
                  onClick={prevSlide}
                  className="btn p-0  rounded-circle shadow-sm border-0 me-2"
                  style={{
                    width: "40px",
                    height: "40px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    backgroundColor: "#FFFF00",
                  }}
                >
                  <FaChevronLeft size={16} className="text-dark" />
                </button>
                <button
                  onClick={nextSlide}
                  className="btn p-0  rounded-circle shadow-sm border-0"
                  style={{
                    width: "40px",
                    height: "40px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    backgroundColor: "#FFFF00",
                  }}
                >
                  <FaChevronRight size={16} className="text-dark" />
                </button>
              </div>
            )}
          </div>

          <div className="row g-4 px-3 mx-0 justify-content-center">
            {visibleCards.map((car, idx) => (
              <div
                key={idx}
                className={`px-3 ${cardsPerView === 1
                  ? "col-12"
                  : cardsPerView === 2
                    ? "col-6"
                    : cardsPerView === 3
                      ? "col-md-4"
                      : "col-lg-3"
                  }`}
              >
                <CarBadge car={car} />
              </div>
            ))}
          </div>
          <div className="text-center mt-4">
            <button
              className="btn btn-dark rounded-5 fw-bold px-4"
              // onClick={`() => navigate(/category/${type.toLowerCase()})`}
              onClick={() => navigate("/cars")}
            >
              ALL CARS
            </button>
          </div>
        </div>
      </Container>
      <style>{`
        .topOfArrow {
          top: 50%;
          padding: 10px;
          // background-color: #BF282A;
        }
        /* Tablet - below 993px */
        @media (max-width: 992px) and (min-width: 768px) {
          .topOfArrow {
            top: 70%;
          }
        }
      `}</style>
    </>
  );
}
