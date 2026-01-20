import React, { useEffect, useState } from "react";
import { Carousel, Row, Col } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import "./luxuryBenefitsSection.css";
import cars from "../assets/tinyhome3.png";

const benefits = [
  {
    // title: "Ditch the Wait: Choose Freedom with Alraee Aldahabis",
    title: "No Delays, Just Drive—Ojis Car Rental Oman Freedom Awaits.",
    // text: `Tired of unreliable public transport in Dubai? Regain control of your travel with Alraee Aldahabi. With our superfast 30-minute delivery, your chosen car can be at your doorstep—anywhere in Dubai —for free! No need to depend on schedules or crowded buses. Discover the joy of flexible car hire and explore Dubai freely, at your own pace.`,
    text: `Tired of unreliable public transport in Oman? Take control of your travel with Ojis Car Rental Oman. With our fast 30-minute delivery service, your selected luxury car can arrive at your doorstep anywhere in Oman — completely free. Say goodbye to strict schedules and crowded buses. Enjoy the freedom of flexible car rentals and explore Oman at your own pace, on your own terms.`,
  },
  {
    // title: "Drive Your Way – Reliable Cars, Ultimate Comfort",
    title: "Freedom to Drive – Trusted Cars, Exceptional Comfort.",

    // text: `Make the most of your Dubai journey with Alraee Aldahabi’s trusted vehicle fleet. Picture yourself exploring the city with spontaneous stops and total flexibility. Every rental includes comprehensive insurance and round-the-clock roadside support, so you can drive worry-free. Select your dream car and begin a smooth, secure, and satisfying rental experience across Dubai.`,
    text: `Elevate your Oman adventure with Ojis Car Rental  trusted fleet of premium vehicles. Imagine exploring the city at your own pace, making spontaneous stops, and enjoying complete freedom. Every rental comes with full insurance coverage and 24/7 roadside assistance, ensuring a worry-free drive. Choose your dream car today and enjoy a smooth, secure, and truly satisfying rental experience across Oman.`,
  },
  {
    // title: "Find the Perfect Car for Your Dubai Journey",
    title: "Discover the Ideal Car for Your Oman Adventure.",

    // text: `Want a vehicle that fits your Dubai lifestyle? At Alraee Aldahabi, we offer an extensive collection—from premium sedans and SUVs to thrilling convertibles and sports cars. Whether you’re chasing adventure or luxury, we have you covered. Benefit from our 250 km daily allowance, giving you the freedom to explore Dubai’s top spots without limits.`,

    text: `Looking for a ride that matches your Oman lifestyle? At Ojis Car Rental, our diverse fleet has it all—from elegant sedans and powerful SUVs to exhilarating convertibles and high-performance sports cars. Whether your goal is pure adventure or unmatched luxury, we’ve got you covered. Enjoy a generous 250 km daily allowance, giving you the freedom to explore Oman’s most iconic destinations without limits. `,
  },
  {
    // title: "Unmatched Value with Round-the-Clock Support",
    title: "Premium Value Backed by Round-the-Clock Service.",

    // text: `Get the most out of your Dubai trip without overspending. Ojis Car Rental Dubai offers clear pricing and exclusive discounts, especially for long-term rentals. We accept multiple payment methods—cash, card, or even cryptocurrency—to suit your needs. With 24/7 support and budget-friendly car hire, you can experience Dubai in style and comfort, without breaking the bank.`,
    text: `Maximize your Oman adventure without overspending. Ojis Car Rental Oman offers transparent rates and exclusive deals, especially for long-term rentals. Pay conveniently using cash, card, or even cryptocurrency. With round-the-clock support and budget-friendly luxury car options, you can explore Oman in style and comfort, all while keeping your expenses in check.`,
  },
];

const LuxuryBenefitsSection = () => {
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const isDesktop = windowWidth >= 992;
  const isTablet = windowWidth < 992 && windowWidth >= 768;
  const itemsPerSlide = isTablet ? 2 : 1;

  const groupedSlides = [];
  for (let i = 0; i < benefits.length; i += itemsPerSlide) {
    groupedSlides.push(benefits.slice(i, i + itemsPerSlide));
  }

  return (
    <section className="bg-dark text-white py-5">
      <div className="container">
        <h2 className=" fw-bold mb-3 text-center" style={{ color: "#BF282A" }}>
          {/* Searching for Luxury Cars? Discover Why Ojis Car Rental Dubai

Leads in Dubai

! */}
          Looking for Luxury Vehicles? Find Out Why Ojis Car Rental Oman Tops
          the Market in Oman !
        </h2>
        <p className="mb-4 text-center">
          {/* At Alraee Aldahabi, luxury isn’t just a promise—it’s our
          standard. Choose from an elite lineup of exotic sports cars and
          refined SUVs that guarantee attention and superior performance. Enjoy
          the perks of free delivery, zero-deposit rental options, and 24/7
          customer assistance for a seamless car rental experience. Searching
          for the best luxury car rental near you? Your journey begins right
          here in Dubai

. */}
          At Ojis Car Rental Oman, luxury isn’t just a promise — it’s our
          standard. Our exclusive fleet features exotic sports cars and premium
          SUVs designed to impress and deliver exceptional performance. Enjoy
          free delivery, no-deposit rentals, and 24/7 customer support for a
          smooth, hassle-free experience. If you’re looking for the ultimate
          luxury car rental in Oman, your extraordinary journey starts here.{" "}
        </p>

        <div className="d-flex justify-content-center mb-5">
          <img
            src={cars}
            alt="Luxury Cars"
            className="img-fluid rounded"
            style={{ maxWidth: "70%", height: "auto" }}
          />
        </div>

        {isDesktop ? (
          <Row className="g-4">
            {benefits.map((item, idx) => (
              <Col key={idx} lg={3} md={6}>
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
                    style={{ maxWidth: "95%" }}
                  >
                    {group.map((item, idx) => (
                      <Col
                        key={idx}
                        // sm={6}
                        className="d-flex justify-content-center"
                      >
                        <div className="benefit-card">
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
