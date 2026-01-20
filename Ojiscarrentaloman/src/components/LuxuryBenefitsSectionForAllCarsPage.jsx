import React, { useEffect, useState } from "react";
import { Carousel, Row, Col } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import "./luxuryBenefitsSectionForAllCarsPage.css";
import cars from "../assets/threecars.png";

const benefits = [
  {
    // title: "1. Drive Luxury, Skip the Stress",
    title: "1. Ride in Luxury Without the Stress",

    // text: `At Alraee Aldahabi, we believe driving a luxury vehicle should be thrilling—not time-consuming or complicated. That’s why we provide seamless bookings, free 30-minute delivery anywhere in Dubai, and multiple payment methods including cash, card, or cryptocurrency. Our exclusive fleet of exotic and high-end cars comes with no hidden charges. Pick your dream car—we’ll handle the rest. No delays. No worries. Just the joy of driving.`,
    text: `At Ojis Car Rental Oman, we believe that luxury driving should be thrilling and effortless. That’s why we provide quick and easy booking, complimentary delivery within 30 minutes anywhere in Oman, and flexible payment options including cash, card, or cryptocurrency. Our curated fleet of premium and exotic cars comes with transparent pricing and no hidden charges. Simply pick your dream vehicle, and we handle the rest — no delays, no complications, just pure driving enjoyment.`,
  },
  {
    // title: "2. Zero Deposit, Maximum Freedom",
    title: "2. No Security Deposit, Maximum Flexibility",

    // text: `Tired of paying deposits to rent a car in Dubai? Ojis Car Rental Dubai gives you the ultimate freedom—no deposit required. With comprehensive insurance, a 250 km daily driving limit, and 24/7 roadside support, you’ll enjoy a truly hassle-free experience. No catch. No confusing terms. Just world-class service and head-turning vehicles waiting for you.`,
    text: `Tired of large deposits holding you back from renting a car in Oman? Ojis Car Rental Oman lets you drive freely with zero deposit. Benefit from full insurance, a 250 km daily allowance, and 24/7 roadside support for a worry-free experience. No fine print—just luxury and convenience at your fingertips.`,
  },
  {
    // title: "3. Premium Cars, Smart Prices",
    title: "3. Luxury Vehicles at Affordable Rates",

    // text: `Who says luxury comes with a hefty price tag? At Alraee Aldahabi, you can choose from iconic brands like Ferrari, Lamborghini, Porsche, BMW, Mercedes, and more—all at unbeatable rates. Whether it’s a powerful sports car or a family-sized SUV, we have the perfect option to match your needs and your budget. Drive the car you love—without overspending.`,
    text: `Who says luxury has to cost a fortune? At Ojis Car Rental Oman
, explore a range of iconic brands like Ferrari, Lamborghini, Porsche, BMW, Mercedes, and more—all offered at competitive prices. Whether you want a high-performance sports car or a spacious family SUV, we have the perfect vehicle to fit your style and budget. Drive your dream car without breaking the bank.`,
  },
];

const LuxuryBenefitsSection = () => {
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const isDesktop = windowWidth >= 980;
  const isTablet = windowWidth < 980 && windowWidth >= 768;
  const itemsPerSlide = isTablet ? 2 : 1;

  // Group benefits into slides
  const groupedSlides = [];
  for (let i = 0; i < benefits.length; i += itemsPerSlide) {
    groupedSlides.push(benefits.slice(i, i + itemsPerSlide));
  }

  return (
    <section className="bg-dark text-white py-5 text-center">
      <div className="container">
        <h2 className=" fw-bold mb-3" style={{ color: "#BF282A" }}>
          {/* Think Luxury Car Rentals Are Overpriced? Think Again. */}
          Believe Luxury Car Rentals Are Too Expensive? Think Again.
        </h2>
        <p className="mb-4">
          {/* Who says luxury car rentals have to come with expensive prices and
          complicated conditions? At Ojis Car
Rental Dubai

, we’re changing
          the way you experience high-end driving. Our carefully curated fleet
          includes luxury SUVs, sleek convertibles, and powerful sports cars
          from top-tier brands like Ferrari, Lamborghini, Bentley, BMW, and
          more—all available at competitive rates that won’t break the bank. */}
          Who says renting a luxury car has to be expensive or difficult? At
          Ojis Car Rental Oman, we’re transforming the way you experience
          premium driving. Our carefully curated fleet includes luxury SUVs,
          sleek convertibles, and powerful sports cars from world-class brands
          such as Ferrari, Lamborghini, Bentley, BMW, and others — all available
          at affordable rates designed to suit your budget without compromising
          on quality or style.
        </p>
        <p>
          {/* What truly sets us apart is our commitment to convenience and
          transparency. We offer free delivery to any location in Dubai

 and
          provide no-deposit rental options, making the process quick, easy, and
          stress-free. With Alraee Aldahabi, you won’t find any hidden
          charges—just clear pricing and top-notch service from the moment you
          book to the moment you return the keys. */}
           What truly sets us apart is our commitment to simplicity
          and transparency. At Ojis Car Rental Oman, we offer complimentary
          delivery across Oman and no-deposit rental options, making your
          experience quick, effortless, and stress-free. With us, you’ll never
          encounter hidden charges — just clear pricing, honest service, and
          smooth support from reservation to return.
        </p>
        <p>
          {/* Whether you're planning a special evening, a business trip, or simply
          want to enjoy the thrill of driving your dream car, we make luxury car
          rental simple, affordable, and unforgettable. And in case you ever
          need help on the road, our 24/7 on-site support team is just a call
          away. At Alraee AldahabiVIP, every journey feels like first
          class—without the first-class price tag. */}
          Whether it’s a night out, a business journey, or simply the thrill of
          driving your dream car, Ojis Car Rental Oman makes luxury rentals
          simple, affordable, and unforgettable. Plus, with our 24/7 support
          team just a call away, you can enjoy complete peace of mind on the
          road. Every ride with Ojis Car Rental Oman VIP feels like first-class
          luxury — without the hefty price tag.
        </p>

        <div className="luxury-car-img d-flex justify-content-center mb-4">
          <img src={cars} alt="Luxury Cars" className="img-fluid1" />
        </div>

        {isDesktop ? (
          <Row className="g-4 justify-content-center">
            {" "}
            {/* Added justify-content-center */}
            {benefits.map((item, idx) => (
              <Col key={idx} lg={4} md={6}>
                {" "}
                {/* Changed from lg={3} to lg={4} for 3 columns */}
                <div className="h-100 d-flex flex-column">
                  <h5 className="mb-3 text-center fw-bold">{item.title}</h5>
                  <div className="bg-white text-dark rounded shadow-sm p-3 flex-grow-1 d-flex flex-column">
                    <p className="mb-0 flex-grow-1">{item.text}</p>
                  </div>
                </div>
              </Col>
            ))}
          </Row>
        ) : (
          <div className="position-relative px-2">
            <Carousel
              indicators={false}
              interval={null}
              nextIcon={
                <span
                  className="carousel-control-next-icon custom-next"
                  aria-hidden="true"
                />
              }
              prevIcon={
                <span
                  className="carousel-control-prev-icon custom-prev"
                  aria-hidden="true"
                />
              }
            >
              {groupedSlides.map((group, groupIdx) => (
                <Carousel.Item key={groupIdx}>
                  <Row
                    className="g-3 justify-content-center mx-auto"
                    style={{ maxWidth: "90%" }}
                  >
                    {group.map((item, idx) => (
                      <Col
                        key={idx}
                        // sm={6}
                        className="d-flex justify-content-center"
                      >
                        <div
                          className="benefit-card"
                          style={{ width: isTablet ? "90%" : "80%" }}
                        >
                          <h5 className=" mb-2 fw-bold text-center">
                            {item.title}
                          </h5>
                          <div className="bg-white text-dark rounded shadow-sm p-3">
                            <p className="mb-0">{item.text}</p>
                          </div>
                        </div>
                      </Col>
                    ))}
                  </Row>
                </Carousel.Item>
              ))}
            </Carousel>
          </div>
        )}
      </div>
    </section>
  );
};

export default LuxuryBenefitsSection;
