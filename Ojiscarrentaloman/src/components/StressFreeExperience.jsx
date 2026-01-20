import { BsDashLg } from "react-icons/bs";
import { Container, Row, Col } from "react-bootstrap";
import luxury from "../assets/Catagory1.png";
import convertable from "../assets/Catagory 2.png";
import sports from "../assets/Catagory 3.png";
import suv from "../assets/Catagory 4.png";

export default function StressFreeExperience() {
  const categories = [
    { name: "SPORT", image: sports },
    { name: "LUXURY", image: luxury },
    { name: "SUV", image: suv },
    { name: "CONVERTIBLE", image: convertable },
  ];

  return (
    <div className="container-fluid p-0">
      <div
        className="d-flex flex-column justify-content-center align-items-center text-center py-5"
        style={{ backgroundColor: "#333333" }}
      >
        <h2 className="fw-bold text-white">
          {/* Cruise Through Dubai

 in Style with Alraee Aldahabi{" "} */}
          Explore Oman’s Roads in Elegance with Ojis Car Rental{" "}
          <BsDashLg style={{ fontSize: "50px", color: "#BF282A" }} />
        </h2>

        <h3 className="fw-bold" style={{ color: "#BF282A" }}>
          {/* Your Trusted Car Rental in Dubai

 for a Stress-Free Experience */}
          Travel Smoothly Across Oman with Trusted Car Rental Services
        </h3>

        <p
          className="text-white "
          style={{
            maxWidth: "1100px",
            margin: "0 20px",
            fontSize: "15px",
            fontWeight: "400",
          }}
        >
          {/* Ojis Car Rental Dubai

is a trusted and leading car rental company in
          Dubai

, known for delivering exceptional service and a premium fleet.
          We offer a wide range of luxury cars, sports cars, SUVs, and
          convertibles from world-renowned automotive brands. Whether you're
          visiting or living in Dubai

, experience top-tier comfort, style, and
          performance at competitive prices. Our no deposit car rental in Dubai


          makes it easier than ever to drive your dream car without financial
          stress. At Ojis Car
Rental Dubai

, we focus on hassle-free
          bookings, flexible rental options, and outstanding customer service.
          Whether it’s a special occasion or a casual ride around the city, we
          have the ideal vehicle to suit your preferences. Contact us 24/7 and
          enjoy the best car hire service in Dubai

 — fast, easy, and reliable. */}
          {/* Ojis Car
Rental Dubai

Car Rental is a trusted name in Dubai

’s car hire industry, renowned for exceptional service and a premium selection of vehicles. Our diverse fleet includes luxury cars, sports cars, SUVs, and convertibles from globally acclaimed automotive brands. Whether you’re a visitor or a resident, enjoy unmatched comfort, style, and performance at highly competitive rates. With our no-deposit car rental in Dubai

, you can drive your dream car without financial hassle. At Ojis Car
Rental Dubai

, we prioritize seamless bookings, flexible rental plans, and outstanding customer support. From special occasions to everyday drives, we have the perfect vehicle to match your needs. Reach out to us any time — our 24/7 service ensures your car hire experience is quick, simple, and dependable. */}
          Ojis Car Rental Oman has built a strong reputation in Oman’s car
          rental market, known for exceptional service and a remarkable
          selection of premium vehicles. Our fleet features luxury sedans,
          high-performance sports cars, roomy SUVs, and stylish convertibles
          from top global brands. Whether you live in Oman or are visiting, we
          provide a remarkable driving experience that combines elegance,
          comfort, and performance — all at competitive rates. With our
          no-deposit rental option, you can enjoy driving your dream car without
          any upfront costs. At Ojis Car Rental Oman, we focus on effortless
          bookings, flexible rental plans, and attentive customer support. From
          everyday journeys to special occasions, we offer the perfect vehicle
          to enhance your experience. And with 24/7 customer assistance, you can
          count on a smooth, fast, and stress-free rental experience whenever
          you need it.
        </p>

        <Container className="mt-5">
          <Row className="g-4 justify-content-center">
            {categories.map((cat, idx) => (
              <Col key={idx} xs={6} md={3} className="text-center">
                <div className="category-card">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="img-fluid rounded hover-grow"
                  />
                  {/* <h5 className="text-white mt-2">{cat.name}</h5> */}
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </div>
    </div>
  );
}
