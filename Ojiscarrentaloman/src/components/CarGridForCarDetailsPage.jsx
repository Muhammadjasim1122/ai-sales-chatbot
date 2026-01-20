import React, { useState, useEffect } from "react";
import { BsDashLg } from "react-icons/bs";
import { Container } from "react-bootstrap";
import CarBadge from "./CarBadge";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import API_BASE_URL from "../config";

export default function CarGrid() {
  const [cardsPerView, setCardsPerView] = useState(4);
  const [startIndex, setStartIndex] = useState(0);

  const [cars, setCars] = useState([]);
  const [originalCars, setOriginalCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sortText, setSortText] = useState("Sort By");

  // useEffect(() => {
  //   fetch(`${API_BASE_URL}/api/vehicle/getvehicles`)
  //     .then((res) => res.json())
  //     .then((data) => {
  //       if (data.success && Array.isArray(data.data)) {
  //         const mappedCars = data.data.map((car) => ({
  //           id: car._id,
  //           name: car.vehicleName,
  //           type: car.category[0],
  //           images: car.photo,
  //           logo: car.logo[0],
  //           price: parseFloat(car.dailyRent) || 0,
  //           km: car.dailyKmLimit,
  //           delivery: "Free Delivery in Oman",
  //           doors: car.door,
  //           seats: car.seat,
  //           luggage: car.luggage,
  //           whatsapp: "+971544492900",
  //           phone: "+971544492900",
  //         }));
  //         setCars(mappedCars);
  //         setOriginalCars(mappedCars);
  //       }
  //       setLoading(false);
       
  //     })
  //     .catch((err) => {
  //       console.error("Error fetching cars:", err);
  //       setLoading(false);
  //     });
  // }, []);

  useEffect(() => {
    fetch(
      "https://www.appicfleet.com/appiccar-apis-ojis/get-available-vehicles.php?adminID=119"
    )
      .then((res) => res.json())
      .then((data) => {
        if (data.issuccess && Array.isArray(data.data)) {
          const mappedCars = data.data.map((car) => ({
            id: car.vehicleID,
            name: car.vehicle_name,
            type: car.type,
            // images: [car.vehicle_img],
             images: Array.isArray(car.additionalimgs)
    ? car.additionalimgs.map((imgObj) => imgObj.image) // ✅ extract image URLs
    : [],
            logo: car.typethumbnail,
            price: car.dailyrent,
            km: "250", // static or from API if available
            delivery: "Free Delivery", // static or from API if available
            doors: "4", // placeholder unless available in API
            seats: "", // placeholder unless available in API
            luggage: "",
            whatsapp: "968 76768188",
            phone: "968 76768188",
          }));
          setCars(mappedCars);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching cars:", err);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      if (width > 1370) setCardsPerView(3);
      else if (width > 1024) setCardsPerView(3);
      else if (width > 768) setCardsPerView(2);
      else setCardsPerView(1);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // useEffect(() => {
  //   const interval = setInterval(() => {
  //     nextSlide();
  //   }, 7000);
  //   return () => clearInterval(interval);
  // }, [cardsPerView, startIndex]);

  useEffect(() => {
    if (cars.length <= cardsPerView) return;

    const interval = setInterval(() => {
      nextSlide();
    }, 7000);

    return () => clearInterval(interval);
  }, [cardsPerView, startIndex, cars.length]);

  const nextSlide = () => {
    setStartIndex((prevIndex) => (prevIndex + cardsPerView) % cars.length);
  };

  const prevSlide = () => {
    setStartIndex(
      (prevIndex) => (prevIndex - cardsPerView + cars.length) % cars.length
    );
  };

  // const visibleCards = [];
  // for (let i = 0; i < cardsPerView; i++) {
  //   visibleCards.push(cars[(startIndex + i) % cars.length]);
  // }
  const visibleCards = [];

  if (cars.length > 0) {
    for (let i = 0; i < Math.min(cardsPerView, cars.length); i++) {
      visibleCards.push(cars[(startIndex + i) % cars.length]);
    }
  }

  return (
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
            Related Products <BsDashLg style={{ fontSize: "40px" }} />
          </h2>
          <div className="position-absolute end-0 top-50 translate-middle-y d-flex">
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
        </div>

        <div className="row g-4 px-3 mx-0 justify-content-center">
          {visibleCards.map((car, idx) => (
            <div
              key={idx}
              className={`px-2 ${
                cardsPerView === 1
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
      </div>
    </Container>
  );
}
