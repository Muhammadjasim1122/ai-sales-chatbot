import React from "react";
import NavBar from "../components/Navbar";
import { BsDashLg } from "react-icons/bs";
import { BsCheckLg } from "react-icons/bs";
import aboutusImg from "../assets/aboutus2car.jpg";
import visionImg from "../assets/aboutpage2.jpeg";
import Footer from "../components/Footer";
import SocialIcons from "../components/SocialIcons";
import mainImage from "../assets/omanbuildimg.jpg";
import HeroSection from "../components/HeroSection";

export default function AboutUsPage() {
  return (
    <>
      <NavBar />
      <HeroSection title="About Us Page" backgroundImage={mainImage} />

      <div className="container">
        <style>{`
    @media (min-width: 1200px) {
      .aboutus-wrapper {
        padding-left: 15rem !important;
        padding-right: 15rem !important;
      }
    }
  `}</style>
        <div className="aboutus-wrapper px-3 px-md-4 px-lg-5 py-4 py-md-5 py-lg-5">
          <h2 className="fw-bold text-center mb-4">
            Why Choose Ojis Car Rental Oman?{" "}
            <BsDashLg style={{ fontSize: "50px" }} />
          </h2>

          <p className="mb-4 text-center">
            {/* Whether you're adding a touch of class to your daily commute or
            making a statement at an important business meeting, choosing the
            right car rental partner can transform your journey. At Alraee Aldahabi
            Car Rental, we offer more than just a vehicle—we deliver style,
            convenience, and value without ever compromising on safety, comfort,
            or affordability. */}
            Whether you’re upgrading your daily commute or looking to make an
            impression at an important business meeting, the right car rental
            service can transform your travel experience. At Ojis Car Rental
            Oman, we offer more than just vehicles — we deliver elegance,
            convenience, and excellent value, all while ensuring top-notch
            safety, unmatched comfort, and affordable options.
          </p>

          <div className="text-center">
            <img
              src={aboutusImg}
              alt="About Us"
              className="img-fluid rounded my-4"
              style={{ maxHeight: "400px", objectFit: "cover" }}
            />
          </div>

          <h2 className="fw-bold text-center mt-5 mb-4">
            Who Are We? <BsDashLg style={{ fontSize: "50px" }} />
          </h2>
          <p className="text-center">
            {/* Ojis Car Rental Dubai

was founded with a clear mission: to make luxury car
            rentals in Dubai

 simple, accessible, and stress-free for everyone.
            Built on a customer-first philosophy, we focus on delivering a
            seamless rental experience where your safety, satisfaction, and
            convenience are our top priorities.. */}
            Ojis Car Rental Oman was founded with a single mission — to make
            luxury car rentals in Oman simple, convenient, and stress-free for
            everyone. With a customer-first approach, we are committed to
            delivering a seamless rental experience where your safety, comfort,
            and satisfaction are always our top priorities.
          </p>
          <p className="text-center">
            {/* From corporate professionals on tight schedules to leisure travelers
            seeking a premium ride, we proudly cater to a wide range of needs.
            Every client receives personalized service and the highest standard
            of care, making each journey smooth, memorable, and completely
            tailored to them */}
            From busy business professionals to leisure travelers seeking a
            luxurious driving experience, Ojis Car Rental Oman proudly serves a
            wide range of clients. Every customer receives personalized
            attention and exceptional service, ensuring each journey is smooth,
            memorable, and tailored to their individual needs.
          </p>
        </div>
      </div>

      {/* --- Our Vision Section --- */}
      <div className=" text-white" style={{ background: "black" }}>
        <div className="container">
          <div className=" row g-4 align-items-center ">
            <div className="col-lg-6">
              {/* <h3 className="fw-bold mb-4">Our Vision & Values</h3> */}
              <h3 className="fw-bold mb-4">Our Purpose & Principles</h3>

              <ul className="list-unstyled">
                <li className="mb-3">
                  <BsCheckLg className="text-warning me-2" />
                  {/* <strong>Comfort First:</strong> Your comfort is our top
                  priority. Every car and every service is designed with your
                  ease in mind. */}
                  <strong>Driven by Comfort:</strong> At Ojis Car Rental Oman,
                  your comfort is our top priority — from the carefully chosen
                  vehicles in our fleet to the premium service we provide.
                </li>
                <li className="mb-3">
                  <BsCheckLg className="text-warning me-2" />
                  {/* <strong>Leading the Way:</strong> We strive to be one of
                  Dubai

’s most trusted and preferred car rental providers by
                  consistently exceeding expectations. */}
                  <strong>Leading with Trust:</strong> We aim to be one of
                  Oman’s most trusted and preferred car rental providers by
                  ensuring excellence at every stage of your rental experience.
                </li>
                <li className="mb-3">
                  <BsCheckLg className="text-warning me-2" />
                  {/* <strong>Smart Mobility Solutions:</strong> We recognize that
                  car rentals are not just about luxury—they’re a practical,
                  cost-effective alternative to car ownership. */}
                  <strong>Smart Mobility Solutions:</strong> Beyond premium
                  vehicles, our rentals provide Oman residents with a practical
                  and worry-free driving option..
                </li>
                <li className="mb-3">
                  <BsCheckLg className="text-warning me-2" />
                  <strong>Hassle-Free Rental:</strong> From occasional trips to
                  everyday travel, our seamless process is built to provide
                  convenience, flexibility, and peace of mind.
                </li>
              </ul>
            </div>
            <div className="col-lg-6 text-center">
              <img
                src={visionImg}
                alt="Our Vision Car"
                className="img-fluid rounded"
                style={{ maxHeight: "320px", objectFit: "cover" }}
              />
            </div>
          </div>
        </div>
      </div>
      <SocialIcons />

      <Footer />
    </>
  );
}
