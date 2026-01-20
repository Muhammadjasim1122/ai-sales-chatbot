import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { BsDashLg } from "react-icons/bs";
import { Container, Row, Col, Badge, Pagination } from "react-bootstrap";
import { Link, useParams } from "react-router-dom";
import FAQ from "../components/FAQ";
import car1 from "../assets/car1.png";
import LuxuryBenefitsSectionForAllCarsPage from "../components/LuxuryBenefitsSectionForAllCarsPage";
import NavBar from "../components/Navbar";
import Footer from "../components/Footer";
import CarsGridForAllCarsPage from "../components/CarGridForAllCarsPage";
import SocialIcons from "../components/SocialIcons";
import mainImage from "../assets/omanbuildimg.jpg";
import HeroSection from "../components/HeroSection";
import API_BASE_URL from "../config";
import MoveToTop from "../components/MoveToTop";

const BrandPage = () => {
  const { brandName } = useParams();
  const [filteredCars, setFilteredCars] = useState([]);
  console.log(brandName);

  useEffect(() => {
    const fetchCars = async () => {
      try {
        const res = await fetch(`https://www.appicfleet.com/appiccar-apis-ojis/get-available-vehicles.php`);
        const json = await res.json();

        if (json.issuccess && Array.isArray(json.data)) {
          const matchedCars = json.data
            .filter(
              (car) => car.make?.toLowerCase() === brandName.toLowerCase()
            )
            .map((car) => ({
              id: car._id,
              name: car.vehicleName,
              type: car.category?.[0] || "N/A",
              // images: car.photo || [],
               images: Array.isArray(car.additionalimgs)
    ? car.additionalimgs.map((imgObj) => imgObj.image) // ✅ extract image URLs
    : [],
              logo: car.logo,
              price: parseFloat(car.dailyRent) || 0,
              km: car.dailyKmLimit,
              delivery: "Free Delivery in Oman",
              doors: car.door,
              seats: car.seat,
              luggage: car.luggage,
              whatsapp: "+971544492900",
              phone: "+971544492900",


               id:car.vehicleID,
            name: car.vehicle_name,
            type: car.type,
images: Array.isArray(car.additionalimgs)
    ? car.additionalimgs.map((imgObj) => imgObj.image) // ✅ extract image URLs
    : [],            // logo: car.logo[0],
            price: parseFloat(car.dailyrent) || 0,
            km: car.dailyKmLimit,
            delivery: "Free Delivery in Oman",
            doors: car.door,
            seats: car.seat,
            luggage: car.luggage,
            whatsapp: "+968 76768188",
            phone: "+968 76768188",
            }));

          setFilteredCars(matchedCars);
        }
      } catch (error) {
        console.error("Error fetching cars:", error);
      }
    };

    fetchCars();
  }, [brandName]);

  const formattedBrandName = brandName
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  const brandTitles = {
    "mercedes-benz": "Luxury Refined — Experience Benz Rentals in Oman",
    "land rover": "Conquer Every Terrain — Rent Land Rover in Oman",
    hyundai: "Smart Driving Starts Here — Rent Hyundai in Oman",
    kia: "Reliable Rides, Affordable Rates — Drive Kia in Oman",
    nissan: "Reliability on Wheels — Rent Nissan in Oman",
    lamborghini: "Live Bold — Rent a Lamborghini in Oman",
    "range-rover": "Drive Royalty — Rent Range Rover in Oman",
    audi: "Luxury Meets Innovation — Audi Rentals in Oman",
    bmw: "Sheer Driving Pleasure — Rent a BMW in Oman",
    chevrolet: "Power & Comfort Combined — Rent Chevrolet in Oman",
    porsche: "Power & Comfort Combined — Rent Chevrolet in Oman",
  };

  const heroTitle =
    brandTitles[brandName.toLowerCase()] ||
    `Experience Comfort & Style — Rent ${formattedBrandName} in Muscat

`;

  return (
    <>
      <NavBar />
      <HeroSection title={heroTitle} backgroundImage={mainImage} />
      <div className="container">
        <h2 className="text-center , fw-bold mt-4">
          VIP Car Rental in Muscat – The Ojis Car Rental Oman Experience{" "}
          <BsDashLg style={{ fontSize: "40px" }} />
        </h2>
        <p className="text-center">
          At Ojis Car Rental, we make luxury car rentals accessible for everyone
          in Muscat, Oman. Experience premium car rental services with no
          security deposit, transparent pricing, and a wide range of high-end
          vehicles to choose from. Whether you prefer stylish sedans or powerful
          SUVs, our flexible rental options and seamless booking process
          guarantee a comfortable and hassle-free experience every time you
          drive with us.
        </p>
        {/* <CarsGridForAllCarsPage cars={cars} /> */}

        <CarsGridForAllCarsPage cars={filteredCars} />
        <div className="container my-5">
          <div className="position-relative custom-box p-2 p-md-5 mx-auto">
            <div className="corner top-left-horizontal"></div>
            <div className="corner top-left-vertical"></div>
            <div className="corner bottom-right-horizontal"></div>
            <div className="corner bottom-right-vertical"></div>
            <h3 className="fw-bold mb-3">
              Unbeatable Value on Luxury Cars in Muscat, Oman{" "}
            </h3>
            <p>
              Looking for a luxury ride without breaking the bank? Understanding
              Muscat’s car rental prices can help you pick the perfect vehicle
              for your journey—without stretching your budget. At Ojis Car
              Rental Oman, we offer affordable luxury rentals, including SUVs,
              sports cars, and premium sedans, all designed to fit every budget
              and lifestyle.
            </p>
            <p>
              Whether you want to explore Muscat’s city streets in style or head
              out on an adventure through Oman’s stunning deserts, we provide
              the perfect blend of luxury and value. With Ojis Car Rental Oman,
              every drive feels like a VIP experience.
            </p>
          </div>
        </div>
      </div>
      <LuxuryBenefitsSectionForAllCarsPage />
      <div className="container">
        <section className="white-section py-5">
          <Container className="shadow p-4 bg-white rounded">
            <Row className="align-items-center flex-column flex-lg-row custom-row">
              <Col xs={12} lg={7} className="order-1 order-lg-1">
                <h4 className="fw-bold">
                  Why Renting a Luxury Car in Muscat, Oman Changes Everything{" "}
                </h4>
                <p>
                  Exploring Muscat in a luxury car transforms every moment into
                  something truly special. Whether you're cruising along the
                  Corniche, driving through the city’s elegant streets, or
                  arriving at an exclusive event, a high-end vehicle enhances
                  the entire experience. Cars like Porsche, Ferrari, and Range
                  Rover don’t just make a statement—they offer exceptional
                  comfort, advanced performance, and timeless style. With
                  no-deposit car rental options in Oman, you can enjoy all this
                  without any financial hassle. Flexible rental plans, premium
                  service, and luxury rides make it the smartest way to
                  experience Muscat and beyond.
                </p>
                <h4 className="fw-bold mt-4">
                  Experience First-Class Travel with Ojis Car Rental in Muscat,
                  Oman
                </h4>
                <p>
                 Why settle for ordinary when you can experience
                  the extraordinary? At Ojis Car Rental Oman, we don’t just rent
                  cars—we create unforgettable driving experiences. Choose from
                  our diverse fleet of premium vehicles, including Jetour T2,
                  Kia Seltos, and Toyota Corolla 2025 models, each offering a
                  perfect blend of style, comfort, and performance. Whether
                  you’re heading to a special event in Muscat, planning a
                  weekend getaway, or simply exploring Oman’s scenic roads, we
                  make sure you travel in comfort and confidence. With our
                  no-deposit policy, fast delivery, and customer-focused
                  service, your journey with Ojis Car Rental Oman is nothing
                  short of exceptional.
                </p>
                <p>Fast Reliable Perfectly tailored for the modern traveler in Oman.</p>
              </Col>

              <Col xs={12} lg={5} className="order-2 order-lg-2 mt-4 mt-lg-0">
                <div className="car-image-box w-100">
                  <img src={car1} alt="Car" className="img-fluid car-image" />
                </div>
              </Col>
            </Row>
          </Container>
        </section>
      </div>

      <FAQ />
      <SocialIcons />
      <MoveToTop />
      <Footer />
    </>
  );
};

export default BrandPage;
