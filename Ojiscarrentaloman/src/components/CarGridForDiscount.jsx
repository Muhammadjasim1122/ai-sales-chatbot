import React, { useState, useEffect } from "react";
import { BsDashLg } from "react-icons/bs";
import { Container } from "react-bootstrap";
import CarBadgeForDiscount from "./CarBadgeForDiscount";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import nodeposit from "../assets/nodeposit.png";
import "animate.css";

export default function CarGridForDiscount({ cars, head1, type }) {
  const [cardsPerView, setCardsPerView] = useState(4);
  const [startIndex, setStartIndex] = useState(0);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  const navigate = useNavigate();

  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
      if (window.innerWidth > 1370) setCardsPerView(4);
      else if (window.innerWidth > 1024) setCardsPerView(3);
      else if (window.innerWidth > 768) setCardsPerView(2);
      else setCardsPerView(1);
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    const autoSlideInterval = setInterval(() => {
      setStartIndex((prevIndex) => {
        const nextIndex = prevIndex + cardsPerView;
        return nextIndex >= cars.length ? 0 : nextIndex;
      });
    }, 5000);

    return () => {
      window.removeEventListener("resize", handleResize);
      clearInterval(autoSlideInterval);
    };
  }, [cardsPerView, cars.length]);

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
  const shouldShowArrows = cardsPerView > 1 && cars.length > cardsPerView;

  return (
    <>
      <Container
        fluid
        className="py-5 px-0"
        style={{ backgroundColor: "#f8f9fa" }}
      >
        <div className="container px-0">
          <div className="position-relative mb-5">
            <h2
              className="fw-bold text-center w-100 m-0"
              style={{ fontSize: "2rem" }}
            >
              Ojis Car Rental Dubai

              Deals: Turn Your Dream Drive Into Reality!
              <BsDashLg style={{ fontSize: "40px" }} />
            </h2>
            {shouldShowArrows && (
              <div className="position-absolute end-0 topOfArrow translate-middle-y d-flex">
                <button
                  onClick={prevSlide}
                  className="btn p-0 rounded-circle shadow-sm border-0 me-2"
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
                className={`px-2 ${cardsPerView === 1
                    ? "col-12"
                    : cardsPerView === 2
                      ? "col-6"
                      : cardsPerView === 3
                        ? "col-md-4"
                        : "col-lg-3"
                  }`}
              >
                {/* <div className="position-relative">
                  <img
                    src={nodeposit}
                    alt="No Deposit"
                    className="position-absolute tada-delay"
                    style={{
                      width: "210px",
                      top: "15%",
                      left: "13%",
                      transform: "translate(-50%, -50%)",
                      zIndex: 10,
                    }}
                  />

                  <CarBadgeForDiscount car={car} />
                </div> */}
                <div
                  className="position-relative d-flex justify-content-center align-items-center"
                  style={{ height: "100%" }}
                >
                  <img
                    src={nodeposit}
                    alt="No Deposit"
                    className="tada-delay badge-image"
                  />
                  <CarBadgeForDiscount car={car} />
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-4">
            <button
              className="btn btn-dark rounded-5 fw-bold px-4"
              onClick={() => navigate(`/category/${type.toLowerCase()}`)}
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
        .badge-image {
          position: absolute;
          top: 10%;
          left: 10%;
          transform: translate(-50%, -50%);
          max-width: 80%; /* Optional scaling */
          z-index: 10;
          pointer-events: none;
        }

        @media (max-width: 1024px) and (min-width: 992px) {
          .badge-image {
            position: absolute;
            // width: 200px;
            top: 10%;
            left: 25%;
            transform: translate(-50%, -50%);
            max-width: 55%;
            z-index: 10;
            pointer-events: none;
          }
        }

        @media (max-width: 767px) {
          .badge-image {
            position: absolute;
            // width: 200px;
            top: 10%;
            left: 25%;
            transform: translate(-50%, -50%);
            max-width: 55%;
            z-index: 10;
            pointer-events: none;
          }
        }

        @media (max-width: 400px) {
          .badge-image {
            position: absolute;
            // width: 200px;
            top: 15%;
            left: 25%;
            transform: translate(-50%, -50%);
            max-width: 65%;
            z-index: 10;
            pointer-events: none;
          }
        }

        /* Tablet - below 993px */
        @media (max-width: 992px) {
          .topOfArrow {
            top: 70%;
          }
        }
      `}</style>
    </>
  );
}
