import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { BsDashLg } from "react-icons/bs";
import { Container, Row, Col } from "react-bootstrap";
import { useParams } from "react-router-dom";

import CarsGridForAllCarsPage from "../components/CarGridForAllCarsPage";
import FAQ from "../components/FAQ";
import car1 from "../assets/car1.png";
import car2 from "../assets/car2.png";
import LuxuryBenefitsSectionForAllCarsPage from "../components/LuxuryBenefitsSectionForAllCarsPage";
import NavBar from "../components/Navbar";
import Footer from "../components/Footer";
import DocumentsSectionForCategoryPage from "../components/DocumentsSectionForCategoryPage";
import SocialIcons from "../components/SocialIcons";
import mainImage from "../assets/omanbuildimg.jpg";
import HeroSection from "../components/HeroSection";
import API_BASE_URL from "../config";
import MoveToTop from "../components/MoveToTop";

const CategoryPage = () => {
  const { categoryName } = useParams();
  const [filteredCars, setFilteredCars] = useState([]);
  console.log(categoryName);

  useEffect(() => {
    const fetchCars = async () => {
      try {
        const res = await fetch(`https://www.appicfleet.com/appiccar-apis-ojis/get-available-vehicles.php`);
        const json = await res.json();

        if (json.issuccess && Array.isArray(json.data)) {
          const matchedCars = json.data
            .filter(
              (car) =>
                car.type?.toLowerCase() === categoryName.toLowerCase()
            )
            .map((car) => ({
            id:car.vehicleID,
            name: car.vehicle_name,
            type: car.type,
            // images: car.vehicle_img,
             images: Array.isArray(car.additionalimgs)
    ? car.additionalimgs.map((imgObj) => imgObj.image) // ✅ extract image URLs
    : [],
            logo: car.logo,
            price: parseFloat(car.dailyrent) || 0,
            km: car.dailyKmLimit,
            delivery: "Free Delivery in Oman",
            doors: car.door,
            seats: car.seat,
            luggage: car.luggage,
            whatsapp: "+968 76768188",
            phone: "+968 76768188",
            // model: car.model
            }));

          setFilteredCars(matchedCars);
        }
      } catch (error) {
        console.error("Error fetching cars:", error);
      }
    };

    fetchCars();
  }, [categoryName]);

  const formattedcategoryName = categoryName
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  const categoryTitles = {
    crossover: "Versatility Meets Comfort — Explore Oman in a Crossover SUV",
    luxury: "Unmatched Elegance — Drive Luxury Cars in Oman Like Never Before",
    sports: "Feel the Rush — Rent a Sport Car and Rule Oman Roads",
  };

  const heroTitle =
    categoryTitles[categoryName.toLowerCase()] ||
    `Your Ride, Your Rules — Find the Perfect Car Rental in Oman`;

  return (
    <>
      <NavBar />
      <HeroSection title={heroTitle} backgroundImage={mainImage} />
      <div className="container">
        <h2 className="text-center fw-bold mt-4">
          VIP Car Rental in Oman – The Ojis Car Rental Experience{" "}
          <BsDashLg style={{ fontSize: "40px" }} />
        </h2>
        <p className="text-center">
          At Ojis Car Rental Oman, we make luxury accessible. Experience premium
          car rental services across Oman with zero security deposit,
          transparent pricing, and a fleet showcasing the world’s most
          prestigious vehicles. Whether you prefer a refined sedan or a striking
          sports car, our flexible rental plans and hassle-free booking process
          guarantee a seamless, first-class experience from start to finish.
        </p>
        <CarsGridForAllCarsPage cars={filteredCars} />
        <div className="container my-5">
          <div className="position-relative custom-box p-2 p-md-5 mx-auto">
            <div className="corner top-left-horizontal"></div>
            <div className="corner top-left-vertical"></div>
            <div className="corner bottom-right-horizontal"></div>
            <div className="corner bottom-right-vertical"></div>
            <h3 className="fw-bold mb-3">
              Unbeatable Value on Luxury Cars in Oman
            </h3>
            <p>
              Want to enjoy a luxury ride without breaking the bank? Knowing how
              car rental pricing works in Oman helps you find the ideal vehicle
              for your trip while staying within budget. At Ojis Car Rental
              Oman, we provide affordable luxury rentals — from SUVs and sports
              cars to premium sedans — all designed to fit every budget
            </p>
            <p>
              Whether you want to cruise through the city in a Lamborghini or
              venture into the desert with a Range Rover, we offer the perfect
              combination of luxury and value—every journey is a VIP experience.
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
                  Why Renting a Luxury Car in Oman Changes Everything{" "}
                </h4>
                <p>
                  Exploring Oman in a luxury car transforms every journey into
                  an unforgettable experience. Whether you’re cruising along
                  Muscat’s coastline, driving through the scenic mountain roads,
                  or arriving at an exclusive event, a high-end vehicle adds
                  elegance and excitement to every moment. Cars like Porsche,
                  Ferrari, and Lamborghini don’t just turn heads—they offer
                  exceptional comfort, advanced performance, and timeless style.
                  With Ojis Car Rental Oman’s no-deposit options, you can enjoy
                  all this luxury without financial hassle. Our flexible rental
                  plans, premium service, and stunning fleet make it the
                  smartest way to experience Oman.
                </p>
                <h4 className="fw-bold mt-4">
                  Step Into First-Class Travel with Ojis Car Rental Oman
                </h4>
                <p>
                  Why settle for ordinary when you can experience the
                  extraordinary? At Ojis Car Rental Oman, we don’t just rent
                  cars—we create unforgettable driving experiences. Choose from
                  our exclusive fleet of luxury vehicles, including Ferrari,
                  Bentley, BMW, and more—each designed to impress and elevate
                  your journey. Whether you’re attending a special event or
                  enjoying a scenic coastal drive through Oman, we ensure you
                  travel in style. With our zero-deposit policy, quick delivery,
                  and customer-focused service, you can enjoy a smooth,
                  stress-free, and luxurious ride every time.
                </p>
                <p>Fast. Reliable. Tailored for the modern traveler.</p>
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
      <DocumentsSectionForCategoryPage />

      <Footer />
    </>
  );
};

export default CategoryPage;
