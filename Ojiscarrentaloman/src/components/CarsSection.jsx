import { useState } from "react";
import { Container, Row, Col, Carousel } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import "./carsSection.css";
import luxury from "../assets/luxury.webp";
import convertable from "../assets/convertable.webp";
import sports from "../assets/sport.webp";
import suv from "../assets/suv.webp";

const carData = [
  {
    // title: "Feel the Rush – Elite Sports Cars Available Now",
    title: "Experience the Thrill – Drive Elite Sports Cars Today",
    // desc: "Chasing the thrill of cruising past the iconic Burj Khalifa? Ojis Car Rental Dubai brings your dream to life with premium sports car rentals in Dubai. Whether it’s a Lamborghini, Ferrari, or Porsche – we deliver unmatched power and elegance right to your doorstep. Turn heads and feel the adrenaline as you drive through Dubai’s vibrant streets in a world-class machine. Make every moment unforgettable with the ultimate blend of performance and prestige.",
    desc: "Dreaming of cruising along Oman stunning coastline or exploring its majestic mountains in style? Ojis Car Rental Oman brings that dream to life with a premium collection of luxury and sports cars. From Lamborghini and Ferrari to Porsche and beyond, we deliver exceptional performance and elegance right to your doorstep. Turn heads and feel the thrill as you drive through Oman scenic roads in a world-class vehicle. Experience unforgettable moments where luxury meets adventure — only with Ojis Car Rental Oman.",

    img: sports,
  },
  {
    // title: "Drive Luxury – Hire Premium Cars in Dubai",
    title: "Experience Luxury – Rent Premium Cars in Oman",
    // desc: "Tick off a bucket-list experience with Alraee Aldahabi’s premium luxury cars in Dubai. Indulge in the perfect balance of comfort and value with our extensive fleet, ranging from sleek sedans to spacious luxury SUVs. Whether you're exploring the city or attending a high-end event, travel in unmatched elegance and ease. Let Ojis Car Rental Dubai be your go-to choice for the best luxury car hire in Dubai.",
    desc: "Experience your dream drive across Oman with Ojis Car Rental’s exclusive selection of luxury vehicles. Discover the perfect balance of elegance, comfort, and performance from our diverse fleet — featuring everything from sleek sedans to powerful premium SUVs. Whether you’re exploring Muscat’s vibrant streets or heading to a special occasion, travel in sophistication and style. Choose Ojis Car Rental Oman as your trusted partner for exceptional luxury car rentals across the Sultanate.",

    img: luxury,
  },
  {
    // title: "Discover the Best SUV Rentals in Dubai",
    title: "Explore Top SUV Rentals in Oman",

    // desc: "Conquer Dubai’s diverse terrain—from Alraee Aldahabisand dunes to bustling highways—with Alraee Aldahabi’s rugged SUV lineup. Looking for power and versatility? Our SUV rental service in Dubai includes top-tier models from Range Rover, Nissan, GMC, and more. Enjoy commanding space, luxurious features, and robust performance designed for every journey. Discover Dubai like never before with the best SUV hire options available.",
    desc: "Conquer Oman’s diverse landscapes — from vast deserts to picturesque coastal roads — in one of our premium SUVs. Seeking the perfect mix of power and versatility? Our Ojis Car Rental Oman SUV fleet features top models from Range Rover, Nissan, GMC, and other leading brands. Experience spacious interiors, luxurious comfort, and high-performance driving designed for every adventure. Explore Oman like never before with our elite SUV rental options.",
    img: suv,
  },
  {
    // title: "Breeze Through Dubai with Our Convertible Rentals",
    title: "Enjoy Open-Air Luxury on Oman Scenic Roads with Our Convertibles",

    // desc: "Feel the breeze and soak up the sunshine as you cruise Dubai in a sleek convertible from Alraee Aldahabi. Choose from premium brands like BMW, Mercedes, and Mustang for an exhilarating open-air drive. Designed for those who crave freedom and flair, our convertible car rentals in Dubai offer a stylish way to explore the city’s stunning sights. Make every mile unforgettable.",
    desc: "Feel the breeze on your face and the sun on your shoulders as you cruise through Oman in a sleek convertible from Ojis Car Rental Oman. Choose from top brands like BMW, Mercedes, and Mustang for an exhilarating open-top driving experience. Ideal for those who cherish freedom and style, our convertible rentals offer a chic and exciting way to explore Oman stunning landscapes and iconic landmarks. Make every drive a truly unforgettable journey.",
    img: convertable,
  },
];

const CarsSection = () => {
  const [index, setIndex] = useState(0);

  const handleSelect = (selectedIndex) => {
    setIndex(selectedIndex);
  };

  return (
    <Container className="my-5">
      {/* Desktop layout */}
      <div className="d-none d-lg-flex">
        <Row>
          <Col lg={6} className="d-flex flex-column justify-content-center">
            <h3 className="fw-bold">
              {/* Decade-Long Legacy of Premium Car Rentals in Dubai

 — */}
              Oman’s Top Choice for Luxury and Reliable Car Rentals — Over a
              Decade of Service
            </h3>
            <p>
              {/* When it comes to luxury car rentals in Dubai

, Alraee Aldahabi
              stands out as a top choice. For over a decade, we’ve been
              dedicated to delivering a premium car rental experience that’s
              smooth, affordable, and indulgent all at once. Our diverse fleet
              gives you the freedom to explore and select the perfect vehicle to
              match your needs. We also offer no deposit car rental in Dubai

,
              making your journey even more accessible and budget-friendly.
              Whatever your travel or lifestyle preferences, we’re here to
              provide a tailored solution just for you. */}
              When it comes to luxury car rentals in Oman, Ojis Car Rental Oman
              is a trusted name. For over a decade, we have been committed to
              delivering a premium rental experience that blends sophistication,
              comfort, and great value. Our extensive fleet offers a variety of
              vehicles to match your preferences and needs, while our no-deposit
              rental option makes driving a luxury car more accessible than
              ever. Whatever your travel plans or lifestyle requirements, we
              provide customized solutions designed to make every journey
              remarkable.
            </p>
          </Col>
          <Col lg={6}>
            {carData.map((car, idx) => (
              <div
                className="d-flex align-items-center mb-4 car-item"
                key={idx}
              >
                <img
                  src={car.img}
                  alt={car.title}
                  className="car-image1 me-3"
                />
                <div>
                  <h5>{car.title}</h5>
                  <p>{car.desc}</p>
                </div>
              </div>
            ))}
          </Col>
        </Row>
      </div>

      {/* Tablet & mobile layout */}
      <div className="d-lg-none">
        <h3 className="fw-bold text-center mb-3">
          The Best in VIP Car Rental for Over a Decade —
        </h3>
        <p className="text-center">
          When you think of luxury car rental in OMan , Ojis Car Rental Oman
          is one of the first names to come to mind. We have been working
          tirelessly for a decade to bring to you an experience that is curated
          to be hassle-free, easy on the pocket, and luxurious at the same time.
          We provide a host of options for you to browse and choose from. We
          also offer Car Rental Services Without Deposit, adding convenience and
          affordability to your experience. Whatever your requirements, we are
          here to cater to them.
        </p>

        <div className="carousel-container">
          <button
            className="carousel-arrow left-arrow"
            onClick={() =>
              setIndex(index === 0 ? carData.length - 1 : index - 1)
            }
          >
            &#10094;
          </button>

          <Carousel
            activeIndex={index}
            onSelect={handleSelect}
            interval={null}
            indicators={false}
            controls={false}
          >
            {carData.map((car, idx) => (
              <Carousel.Item key={idx}>
                <div className="d-flex justify-content-center">
                  <div className="car-item text-center carousel-text-wrapper">
                    <img
                      src={car.img}
                      alt={car.title}
                      className="car-image1 mb-2"
                    />
                    <h4 className="fw-bold">{car.title}</h4>
                    <p>{car.desc}</p>
                  </div>
                </div>
              </Carousel.Item>
            ))}
          </Carousel>

          <button
            className="carousel-arrow right-arrow"
            onClick={() =>
              setIndex(index === carData.length - 1 ? 0 : index + 1)
            }
          >
            &#10095;
          </button>
        </div>
      </div>
    </Container>
  );
};

export default CarsSection;
