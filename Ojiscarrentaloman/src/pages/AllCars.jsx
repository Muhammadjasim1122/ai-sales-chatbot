import { React, useState, useEffect } from "react";
import NavBar from "../components/Navbar";
import { Container, Row, Col, Card, Dropdown } from "react-bootstrap";
import { BsDashLg } from "react-icons/bs";
import CarsGridForAllCarsPage from "../components/CarGridForAllCarsPage";
import FAQ from "../components/FAQ";
import Footer from "../components/Footer";
import car1 from "../assets/car1.png";

import car2 from "../assets/car2.png";
import LuxuryBenefitsSectionForAllCarsPage from "../components/LuxuryBenefitsSectionForAllCarsPage";
import SocialIcons from "../components/SocialIcons";
import mainImage from "../assets/omanbuildimg.jpg";
import HeroSection from "../components/HeroSection";
import API_BASE_URL from "../config";
import MoveToTop from "../components/MoveToTop";
import { Link } from "react-router-dom";
import gif1st from "../assets/firstsechomeojis.mp4";

export default function AllCars() {
  const [cars, setCars] = useState([]);
  const [originalCars, setOriginalCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sortText, setSortText] = useState("Sort By");

  useEffect(() => {
    fetch(`https://www.appicfleet.com/appiccar-apis-ojis/get-available-vehicles.php`)
      .then((res) => res.json())
      .then((data) => {
        console.log("Fetched Cars Data:", data);
        if (data.issuccess && Array.isArray(data.data)) {
          const mappedCars = data.data.map((car) => ({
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
            whatsapp: "+971544492900",
            phone: "+971544492900",
          }));
          setCars(mappedCars);
          setOriginalCars(mappedCars);
        }
        setLoading(false);
        // console.log("Mapped Cars:", mappedCars);
      })
      .catch((err) => {
        console.error("Error fetching cars:", err);
        setLoading(false);
      });
  }, []);
  const handleSort = (order) => {
    if (order === "clear") {
      setCars(originalCars);
      setSortText("Sort By");
    } else {
      const sortedCars = [...cars].sort((a, b) => {
        return order === "lowToHigh" ? a.price - b.price : b.price - a.price;
      });
      setCars(sortedCars);
      setSortText(
        order === "lowToHigh" ? "Price: Low to High" : "Price: High to Low"
      );
    }
  };

  return (
    <>
      <NavBar />
      <HeroSection
        title="Ojis Car
Rental Oman

"
        backgroundImage={mainImage}
      />
      <div className="container">
        {/* Heading and Sort Row */}

        {/* <div className="row align-items-center my-4 mt-4">
          <div className="col-12 col-md-8 text-center mx-auto">
            <h2 className="fw-bold">
              VIP Car Hire in Dubai

 — The Ojis Car Rental Dubai

Experience
              <BsDashLg style={{ fontSize: "40px" }} />
            </h2>
          </div>
          <div className="col-12 col-md-4 text-md-end text-center mt-3 mt-md-0">
            <Dropdown onSelect={handleSort}>
              <Dropdown.Toggle
                variant="warning"
                id="dropdown-sort"
                className="rounded-pill px-4"
              >
                {sortText}
              </Dropdown.Toggle>
              <Dropdown.Menu className="bg-warning">
                <Dropdown.Item eventKey="lowToHigh">
                  Price: Low to High
                </Dropdown.Item>
                <Dropdown.Item eventKey="highToLow">
                  Price: High to Low
                </Dropdown.Item>
                {sortText !== "Sort By" && (
                  <>
                    
                    <Dropdown.Item eventKey="clear">Clear Sort</Dropdown.Item>
                  </>
                )}
              </Dropdown.Menu>
            </Dropdown>
          </div>
        </div> */}

        <div className="row align-items-center my-4 mt-4">
          <div className="col-12 col-md-8 text-center mx-auto">
            <h2 className="fw-bold">
              Luxury VIP Car Hire in Oman — The Signature Ojis Car Rental
              Experience
              <BsDashLg style={{ fontSize: "40px" }} />
            </h2>
          </div>

          <div className="col-12 col-md-4 d-flex justify-content-center mt-3 mt-md-0">
            <Dropdown onSelect={handleSort}>
              <Dropdown.Toggle
                variant=""
                id="dropdown-sort"
                className="rounded-pill px-4"
                style={{ backgroundColor: "#BF282A", color: "white" }}
              >
                {sortText}
              </Dropdown.Toggle>
              <Dropdown.Menu className="">
                <Dropdown.Item eventKey="lowToHigh">
                  Price: Low to High
                </Dropdown.Item>
                <Dropdown.Item eventKey="highToLow">
                  Price: High to Low
                </Dropdown.Item>
                {sortText !== "Sort By" && (
                  <Dropdown.Item eventKey="clear">Clear Sort</Dropdown.Item>
                )}
              </Dropdown.Menu>
            </Dropdown>
          </div>
        </div>

        <p className="text-center">
          {/* At Alraee Aldahabi, we bring luxury within reach. Enjoy top-tier
          car rental services in Dubai

 with zero security deposit, transparent
          pricing, and a fleet that features some of the world’s most
          prestigious vehicles. From elegant sedans to head-turning sports cars,
          our flexible rental options and hassle-free booking process ensure a
          smooth, premium experience from start to finish. */}
          At Ojis Car Rental Oman, we make luxury driving simple and accessible.
          Enjoy premium vehicles with no security deposit, honest pricing, and a
          handpicked selection of world-class sedans, sports cars, and SUVs.
          With flexible rental options and an easy booking process, your journey
          across Oman will be smooth, comfortable, and refined from start to
          finish.
        </p>
        <p className="text-center fw-bold">
          For more details you can contact us on WhatsApp
          <br />
          (All cars are available even if they are not mentioned on website)
        </p>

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
        <CarsGridForAllCarsPage cars={cars} />
        <div className="container my-5">
          <div className="position-relative custom-box p-2 p-md-5 mx-auto">
            <div className="corner top-left-horizontal"></div>
            <div className="corner top-left-vertical"></div>
            <div className="corner bottom-right-horizontal"></div>
            <div className="corner bottom-right-vertical"></div>
            <h3 className="fw-bold mb-3">
              {/* Unbeatable Value on Luxury Cars in Dubai

 */}
              Top Luxury Cars at Competitive Prices in Oman
            </h3>
            <p>
              {/* Looking for a luxury ride without overspending? Understanding
              Dubai

’s car rental pricing can help you choose the perfect vehicle
              for your trip—without compromising your budget. At Alraee
              Aldahabi, we offer affordable luxury rentals, including SUVs,
              sports cars, and premium sedans, all priced to suit every budget. */}
              Looking for a luxury car that matches your budget? Understanding
              Oman’s car rental rates allows you to find the perfect vehicle
              without overspending. At Ojis Car Rental Oman, we make premium
              travel affordable with a wide range of luxury sedans, powerful
              SUVs, and high-performance sports cars—all priced to suit every
              budget and lifestyle.
            </p>
            <p>
              {/* Whether you want to cruise through the city in a Lamborghini or
              venture into the desert with a Range Rover, we offer the perfect
              combination of luxury and value—every journey is a VIP experience. */}
              Whether you’re cruising through Oman’s vibrant streets in a
              Lamborghini or venturing across its golden dunes in a Range Rover,
              Ojis Car Rental Oman offers the perfect mix of elegance and
              value—turning every drive into a first-class experience.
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
                  {/* Why Renting a Luxury Car in Dubai

 Changes Everything{" "} */}
                  Why a Luxury Car Rental in Oman Makes All the Difference
                </h4>
                <p>
                  {/* Exploring Dubai

 in a luxury car turns every moment into
                  something extraordinary. Whether you're cruising down Palm
                  Jumeirah, driving past the iconic skyline, or arriving at an
                  exclusive event, a high-end vehicle elevates the entire
                  experience. Cars like Porsche, Ferrari, and Lamborghini don’t
                  just make a statement—they deliver superior comfort,
                  cutting-edge performance, and unforgettable style. With
                  no-deposit car rental options in Dubai

, you can enjoy all of
                  this without financial stress. Flexible rental plans, premium
                  service, and head-turning rides make it the smartest way to
                  experience the city. */}
                  Discover Oman in a luxury car and transform every drive into a
                  truly memorable experience. Whether you’re cruising along
                  scenic coastal highways, taking in Muscat’s stunning skyline,
                  or arriving at a high-profile event, a premium vehicle makes
                  every moment extraordinary. Ojis Car Rental Oman offers a
                  carefully curated fleet featuring top-tier brands like
                  Porsche, Ferrari, and Lamborghini, delivering unmatched
                  comfort, cutting-edge performance, and striking design. With
                  no-deposit rentals and flexible plans, you can enjoy luxury
                  driving without financial concerns. Transparent pricing,
                  exceptional service, and a fleet of iconic cars make exploring
                  Oman in style effortless and unforgettable.
                </p>
                <h4 className="fw-bold mt-4">
                  {/* Step Into First-Class Travel with Ojis Car Rental Dubai

*/}
                  Elevate Your Journey to First-Class with Ojis Car Rental Oman
                </h4>
                <p>
                  {/* Why settle for average when you can have the extraordinary? At
                  Alraee Aldahabi, we don’t just provide cars—we deliver elite
                  experiences. Choose from our handpicked fleet of luxury brands
                  like Ferrari, Bentley, BMW, and more, all designed to turn
                  heads and maximize your enjoyment. Whether it’s a red-carpet
                  event or a relaxing coast-side cruise, we make sure you stand
                  out. Our no-deposit policy, fast delivery, and customer-first
                  approach let you drive stress-free and in complete style. */}
                  Why settle for ordinary when you can experience extraordinary?
                  At Ojis Car Rental Oman, we do more than just provide cars —
                  we craft memorable driving experiences. Choose from our
                  exclusive fleet of luxury vehicles, including Ferrari,
                  Bentley, BMW, and more, each built to impress and enhance your
                  journey. Whether you’re attending a high-profile event or
                  taking a scenic drive along Oman’s coastline, we ensure every
                  ride radiates style, elegance, and confidence. With no-deposit
                  rentals, fast delivery, and a customer-focused approach, you
                  can enjoy Oman in luxury and comfort without any hassle.
                </p>
                {/* <p>Fast. Reliable. Tailored for the modern traveler.</p> */}
                <p>Speedy. Trustworthy. Made for the modern explorer.</p>
              </Col>

              <Col xs={12} lg={5} className="order-2 order-lg-2 mt-4 mt-lg-0">
                <div className="car-image-box w-100">
                  <img src={car1} alt="Car" className="img-fluid car-image" />
                </div>
              </Col>
            </Row>
          </Container>
        </section>

        {/* Bottom Black Section */}
        {/* <section className="why-us-wrapper position-relative">
            <div className="stacked-colors">
              <div className="bg-#BF282A" />
              <div className="bg-white" />
              <div className="bg-black text-white py-5">
                <Container>
                  <Row>
                    <Col md={6}>
                      <h4 className="fw-bold">
                        Why Ojis Car Rental Dubai

is Your Best Choice in Dubai

?
                      </h4>
                      <p>
                        Looking to rent a car in Dubai

 without deposit? Golden
                        VIP Car Rental makes it a reality. Our services cater to
                        those who desire luxury, convenience, and flexibility...
                      </p>
                    </Col>
                  </Row>
                </Container>
              </div>
            </div>
            <div className="car2-overlap-container">
              <div className="#BF282A-box p-4">
                <img src={car2} alt="Car" className="img-fluid car2-image" />
              </div>
            </div>
          </section> */}
      </div>
      <SocialIcons />
      <MoveToTop />

      <FAQ />
      <Footer />
    </>
  );
}
