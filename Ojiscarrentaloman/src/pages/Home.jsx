import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import NavBar from "../components/Navbar";
import Categories from "../components/Categories";
import Brands from "../components/Brands";
import CarGrid from "../components/CarGrid";
import StressFreeExperience from "../components/StressFreeExperience";
import FAQ from "../components/FAQ";
import VIPSection from "../components/VIPSection";
import DocumentsSection from "../components/DocumentsSection";
import CarsSection from "../components/CarsSection";
import LuxuryBenefitsSection from "../components/LuxuryBenefitsSection";
import SocialIcons from "../components/SocialIcons";
import Footer from "../components/Footer";
// import heroImage from "../assets/herowithtiny.png";
import heroImage from "../assets/ojisbanner.jpg";

import "../App.css";
import GoogleReviews from "../components/GoogleReviews";
import CarGridForDiscount from "../components/CarGridForDiscount";
import API_BASE_URL from "../config";
import gif1st from "../assets/ojisfirstsec.mp4";
import gif2nd from "../assets/ojissecondsec.mp4";
import MoveToTop from "../components/MoveToTop";

export default function HomePage() {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);

  // const heading1 = "Step Into Luxury: Browse Our Exclusive Fleet Now!";
  const heading1 = "Enter a World of Luxury: Explore Our Exclusive Fleet Today!"
  // const heading2 = "Comfort Meets Style: Rent a Crossover in Dubai Today";
  const heading2 = "Enjoy Luxury and Comfort: Book Your Saloon Rental in Oman Now";


  // const heading3 = "Drive Dubai in Style with Our Exclusive Luxury Fleet";
  const heading3 = "Discover Oman in Ultimate Style with Our Exclusive Fleet of Luxury Cars";
  // useEffect(() => {
  //   const fetchContact = async () => {
  //     try {
  //       const res = await fetch(`${API_BASE_URL}/api/contact/getlatestcontact`);
  //       const data = await res.json();
  //       if (data.success && data.data) {
  //         setContact(data.data);
  //       }
  //     } catch (error) {
  //       console.error("Error fetching contact:", error);
  //     }
  //   };

  //   fetchContact();
  // }, []);

  useEffect(() => {
    const fetchCars = async () => {
      try {
        const res = await fetch(`https://www.appicfleet.com/appiccar-apis-ojis/get-available-vehicles.php`);
        const json = await res.json();
        if (json.issuccess && Array.isArray(json.data)) {
          const normalizedCars = json.data.map((car) => ({
            id: car.vehicleID,
            name: car.vehicle_name,
            type: car.type,
            // images: car.additionalimgs,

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
            whatsapp: "+971544492900",
            phone: "+971544492900",
            // model: car.model
          }));
          console.log("normalizedCars:", normalizedCars);
          setCars(normalizedCars);
        } else {
          console.error("Unexpected API format", json);
        }
      } catch (error) {
        console.error("Failed to fetch cars:", error);
      } finally {
        setLoading(false);
      }
    };


    fetchCars();
  }, []);


  const luxuryCars = cars
    .filter((car) => car.type === "crossover")
    .slice(0, 4);
  const crossoverCars = cars
    .filter((car) => car.type?.toLowerCase() === "saloon")
    .slice(0, 4);
  const sedanCars = cars
    .filter((car) => car.type?.toLowerCase() === "suv")
    .slice(0, 4);

  // console.log("Crossover Cars:", crossoverCars);
  // console.log("Sedan Cars:", sedanCars);

  return (
    <div>
      <NavBar />
      <img src={heroImage} alt="hero-image" className="hero-img" />

      <Categories />
      {/* <Brands /> */}

      {loading ? (
        <div className="text-center my-5">Loading cars...</div>
      ) : (
        <>
          {/* <CarGrid cars={luxuryCars} head1={heading1} type="luxury" /> */}
          <CarGrid cars={crossoverCars} head1={heading2} type="crossover" />
          {/* <CarGridForDiscount cars={luxuryCars} type="luxury" /> */}

          <div className="container my-4">
            <div className="row">
              <div className="col-12">
                <Link to="/cars">
                  <video
                    src={gif1st}
                    autoPlay
                    muted
                    loop
                    playsInline
                    style={{
                      width: "100%",
                      height: "auto",
                      objectFit: "cover",
                      borderRadius: "1%",
                      cursor: "pointer",
                    }}
                  ></video>
                </Link>
              </div>
            </div>
          </div>

          <CarGrid cars={sedanCars} head1={heading3} type="sedan" />

          <div className="container my-4">
            <div className="row">
              <div className="col-12">
                <Link to="/cars">
                  <video
                    src={gif2nd}
                    autoPlay
                    muted
                    loop
                    playsInline
                    style={{
                      width: "100%",
                      height: "auto",
                      objectFit: "cover",
                      borderRadius: "1%",
                      cursor: "pointer",
                    }}
                  ></video>
                </Link>
              </div>
            </div>
          </div>
        </>
      )}

      <StressFreeExperience />
      <CarsSection />
      <LuxuryBenefitsSection />
      <FAQ />
      <VIPSection />
      {/* <GoogleReviews /> */}
      <DocumentsSection />
      <SocialIcons />
      <MoveToTop />
      <Footer />
      <style>{`
        body {
          overflow-x: hidden;
        }
      `}</style>
    </div>
  );
}
