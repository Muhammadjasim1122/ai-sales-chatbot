import { useState, useEffect, useRef } from "react";
import { BsDashLg } from "react-icons/bs";
import { Container, Row, Col } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import "./categories.css";
import Slider from "react-slick";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation, Autoplay } from "swiper/modules";

import API_BASE_URL from "../config";
import img1 from "../assets/convertiblecat.png"
import img2 from "../assets/luxurysuv.png"
import img3 from "../assets/sportscat.png"
import img4 from "../assets/luxurycat.png"
import img5 from "../assets/eco.png"
import img6 from "../assets/s4.png"

export default function Categories() {
  const [categories, setCategories] = useState([]);
  const [allCars, setAllCars] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredCars, setFilteredCars] = useState([]);

  const prevRef = useRef(null);
  const nextRef = useRef(null);

  const navigate = useNavigate();

  // Fetch vehicles and extract unique types (categories)
  useEffect(() => {
    fetch(`https://www.appicfleet.com/appiccar-apis-ojis/get-available-vehicles.php`)
      .then((res) => res.json())
      .then((data) => {
        console.log("Vehicles data====>:", data);
        if (data.issuccess && Array.isArray(data.data)) {
          setAllCars(data.data);

          // Extract unique types (categories)
          const uniqueTypes = [...new Set(data.data.map(vehicle => vehicle.type).filter(Boolean))];
          
          // Create category objects with title
          const categoriesData = uniqueTypes.map((type, index) => ({
            _id: `cat_${index}`,
            title: type
          }));
          
          setCategories(categoriesData);
        }
      })
      .catch(console.error);
  }, []);

  console.log("categories:", categories);

  const generateSlug = (car) => {
    const baseSlug = car.vehicle_name
      .toLowerCase()
      .replace(/\s+/g, "-")      
      .replace(/[^\w-]+/g, "");  

    return `${baseSlug}?id=${car.vehicleID}`;
  };

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);

    if (value.length > 0) {
      const matches = allCars.filter((car) =>
        car.vehicle_name.toLowerCase().includes(value.toLowerCase())
      );
      setFilteredCars(matches);
    } else {
      setFilteredCars([]);
    }
  };

  const handleSelectCar = (slug) => {
    navigate(`/car/${slug}`);
    setSearchTerm("");
    setFilteredCars([]);
  };

  // Function to get category image
  const getCategoryImage = (categoryTitle) => {
    const title = categoryTitle.toLowerCase().trim();
    switch(title) {
      case "convertible":
        return img1;
      case "luxury":
        return img4;
      case "suv":
        return img2;
      case "sports":
        return img3;
      case "economy":
        return img5;
      case "crossover":
        return img2; // Using SUV image for Crossover
      case "sedan":
        return img6;
      default:
        return img5; // Default image
    }
  };

  return (
    <>
      <div className="d-flex flex-column justify-content-center align-items-center text-center mt-4">
        <div
          className="search-container position-relative mb-3 w-100 px-3"
          style={{ maxWidth: "600px" }}
        >
          <div className="input-group">
            <input
              type="text"
              className="form-control rounded-pill text-center fw-semibold me-3"
              placeholder="Enter Keyword"
              value={searchTerm}
              onChange={handleSearchChange}
            />
            <button
              className="btn fw-bold px-4 rounded-pill border-2 border-button text-dark bg-white" 
              type="button"
              onClick={() => {
                const match = allCars.find((car) =>
                  car.vehicle_name
                    .toLowerCase()
                    .includes(searchTerm.toLowerCase())
                );
                if (match) {
                  handleSelectCar(generateSlug(match));
                }
              }}
            >
              Search
            </button>
          </div>

          {filteredCars.length > 0 && (
            <ul className="list-group position-absolute w-100 mt-1 z-3">
              {filteredCars.map((car) => (
                <li
                  key={car.vehicleID}
                  className="list-group-item list-group-item-action"
                  onClick={() => handleSelectCar(generateSlug(car))}
                  style={{ cursor: "pointer" }}
                >
                  <img
                    src={car.vehicle_img}
                    alt={car.vehicle_name}
                    width={50}
                    height={30}
                    className="me-2"
                    style={{ objectFit: "cover", borderRadius: "4px" }}
                  />
                  {car.vehicle_name}
                </li>
              ))}
            </ul>
          )}
        </div>

        <h2 className="fw-bold">
          Ojis Car Rental – Reliable & Affordable Car Rentals in Oman{" "}
          <BsDashLg style={{ fontSize: "50px" }} />
        </h2>

        {/* Categories Carousel */}
        <div
          className="category-carousel w-100 px-3 px-md-5"
          style={{ backgroundColor: "#d9d9d9" }}
        >
          <Swiper
            modules={[Navigation, Autoplay]}
            spaceBetween={20}
            slidesPerView={4}
            autoplay={{ delay: 3000 }}
            onInit={(swiper) => {
              swiper.params.navigation.prevEl = prevRef.current;
              swiper.params.navigation.nextEl = nextRef.current;
              swiper.navigation.init();
              swiper.navigation.update();
            }}
            breakpoints={{
              1200: { slidesPerView: 4 },
              992: { slidesPerView: 3 },
              768: { slidesPerView: 2 },
              0: { slidesPerView: 2 },
            }}
            className="category-swiper position-relative"
          >
            {categories.length > 0 ? (
              categories.map((cat) => (
                <SwiperSlide key={cat._id}>
                  <Link
                    to={`/category/${cat.title.toLowerCase()}`}
                    className="text-decoration-none text-center d-block"
                  >
                    <img
                      src={getCategoryImage(cat.title)}
                      alt={cat.title}
                      className="img-fluid"
                      style={{
                        height: "120px",
                        objectFit: "contain",
                        cursor: "pointer",
                      }}
                    />
                    <p className="fw-bold mt-2 text-dark">{cat.title}</p>
                  </Link>
                </SwiperSlide>
              ))
            ) : (
              <div className="text-center py-4 w-100">
                <p>Loading categories...</p>
              </div>
            )}

            {/* Custom Navigation Buttons with refs */}
            <div ref={prevRef} className="custom-prev nav-btn">
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="white"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </div>

            <div ref={nextRef} className="custom-next nav-btn">
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="white"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </div>
          </Swiper>
        </div>

        <button
          className="btn btn-dark rounded-5 fw-bold mt-3"
          onClick={() => navigate("/cars")}
        >
          ALL CARS
        </button>
      </div>
    </>
  );
}
