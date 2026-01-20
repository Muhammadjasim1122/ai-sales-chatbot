import { React, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Container, Row, Col } from "react-bootstrap";
import {
  FaWhatsapp,
  FaPhoneAlt,
  FaEnvelope,
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaTiktok,
  FaLinkedin,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { IoLogoGooglePlaystore } from "react-icons/io5";
import img1 from "../assets/playstore.jpeg";
import img2 from "../assets/appstore.jpeg";
import img3 from "../assets/tabby.jpeg";
import img4 from "../assets/tamara.jpeg";

import API_BASE_URL from "../config";

export default function Footer() {
  const [categories, setCategories] = useState([]);
  const [contact, setContact] = useState(null);
  useEffect(() => {
    fetch(
      "https://www.appicfleet.com/appiccar-apis-ojis/get-available-vehicles.php?adminID=119"
    )
      .then((res) => res.json())
      .then((json) => {
        if (json.issuccess && Array.isArray(json.data)) {
          const categoryMap = {};

          json.data.forEach((car) => {
            const typeKey = car.type || "Unknown";
            if (!categoryMap[typeKey]) {
              categoryMap[typeKey] = typeKey;
            }
          });
          // setCategories(Object.values(categoryMap));
        }
      })
      .catch(console.error);
  }, []);

  // useEffect(() => {
  //   fetch(`${API_BASE_URL}/api/category/getcategories`)
  //     .then((res) => res.json())
  //     .then((data) => {
  //       if (data.success && Array.isArray(data.data)) {
  //         setCategories(data.data);
  //       }
  //     })
  //     .catch(console.error);
  // }, []);

  useEffect(() => {
    // Fetch vehicles and extract unique categories only
    fetch(`https://www.appicfleet.com/appiccar-apis-ojis/get-available-vehicles.php?adminID=119`)
      .then((res) => res.json())
      .then((data) => {
        if (data.issuccess && Array.isArray(data.data)) {
          // Extract unique types (categories)
          const uniqueTypes = [
            ...new Set(
              data.data.map((vehicle) => vehicle.type).filter(Boolean)
            ),
          ];

          const categoriesData = uniqueTypes.map((type) => ({
            title: type,
          }));

          setCategories(categoriesData);
        }
      })
      .catch((err) => {
        console.error("Error fetching vehicles:", err);
      });
  }, []);

  console.log("Categories Data:", categories);


  useEffect(() => {
    const fetchContact = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/api/contact/getlatestcontact`);
        const data = await res.json();
        if (data.success && data.data) {
          setContact(data.data);
        }
      } catch (error) {
        console.error("Error fetching contact:", error);
      }
    };

    fetchContact();
  }, []);

  const openLink = (url) => {
    if (!url) return;
    const formattedUrl = url.startsWith("http") ? url : `https://${url}`;
    window.open(formattedUrl, "_blank");
  };

  return (
    <footer className="bg-dark text-white pt-5 pb-4 mt-3">
      <Container>
        <Row className="gy-4">
          {/* Column 1: Company Info */}
          <style>{`
  @media (min-width: 768px) {
    .footer-section1 {
      display: flex;
      justify-content: center !important;
    }
  }

  @media (max-width: 767.98px) {
    .footer-section {
      text-align: left !important;
    }
  }

  @media (min-width: 990.98px) {
    .available-supported-section {
      margin: 35px;
    }
  }
`}</style>

          <Col
            xs={12}
            lg={3}
            className="order-1 text-center text-lg-start footer-section"
          >
            <h5 className="fw-bold mb-3 " style={{ color: "#BF282A" }}>
              Ojis Car Rental Oman
            </h5>
            <p>
              Ojis Car Rental Oman redefines luxury travel with a premium fleet
              and unparalleled service. We bring you comfort, style, and
              convenience whenever you need it. At Ojis Car Rental Oman,
              customer satisfaction isn’t just a promise — it’s the standard we
              uphold.
            </p>
            <Link
              to="/about-us"
              className="btn btn-outline-light btn-sm mt-2 custom-hover-#BF282A"
            >
              Continue Reading
            </Link>
          </Col>

          {/* Column 2: Useful Links */}
          <Col
            xs={12}
            sm={4}
            lg={2}
            className="order-2 text-center text-lg-start footer-section"
          >
            <h6 className="fw-bold mb-3 " style={{ color: "#BF282A" }}>
              Useful Links
            </h6>
            <ul className="list-unstyled">
              <li>
                <Link
                  to="/about-us"
                  className="text-white text-decoration-none"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/blog" className="text-white text-decoration-none">
                  Blogs & News
                </Link>
              </li>
              <li>
                <Link
                  to="/contact-us"
                  className="text-white text-decoration-none"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </Col>

          {/* Column 3: Categories */}
          <Col
            xs={12}
            sm={4}
            lg={2}
            className="order-3 text-center text-lg-start footer-section"
          >
            <h6 className="fw-bold mb-3 " style={{ color: "#BF282A" }}>
              Categories
            </h6>
            {/* <ul className="list-unstyled">
              <li>
                <Link
                  to="/category/sports"
                  className="text-white text-decoration-none"
                >
                  Sports
                </Link>
              </li>
              <li>
                <Link
                  to="/category/luxury"
                  className="text-white text-decoration-none"
                >
                  Luxury
                </Link>
              </li>
              <li>
                <Link
                  to="/category/suv"
                  className="text-white text-decoration-none"
                >
                  SUV
                </Link>
              </li>
              <li>
                <Link
                  to="/category/convertible"
                  className="text-white text-decoration-none"
                >
                  Convertible
                </Link>
              </li>
              <li>
                <Link
                  to="/category/family"
                  className="text-white text-decoration-none"
                >
                  Family
                </Link>
              </li>
            </ul> */}
            {categories.map((cat, index) => (
              <Link
                key={index}
                to={`/category/${cat.title.toLowerCase()}`}
                className="text-decoration-none text-white d-block "
              >
                {cat.title}
              </Link>
            ))}
          </Col>

          {/* Column 4: Support */}

          <Col
            xs={12}
            sm={4}
            lg={3}
            className="order-4 text-center text-lg-start footer-section"
          >
            <h6 className="fw-bold mb-3 " style={{ color: "#BF282A" }}>
              Support
            </h6>

            {/* <p className="mb-1">
              <Link
                to="https://maps.app.goo.gl/D7y9K8wJmCqfM3YKA"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white text-decoration-none"
              >
                7 45 St - Al Garhoud - Dubai -
                United Arab Emirates
              </Link>
            </p> */}

            <p className="mb-1">
              <a
                href="https://www.google.com/maps/place/Ojis+Car+Rental/@23.5788623,58.3552002,17z/data=!3m1!4b1!4m6!3m5!1s0x3e8e0187096e0ceb:0xa9676e8120255a8c!8m2!3d23.5788623!4d58.3552002!16s%2Fg%2F11yldc2nt2?entry=ttu&g_ep=EgoyMDI1MTAyMi4wIKXMDSoASAFQAw%3D%3D"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white text-decoration-none"
              >
                Ojis Car Rental –  Oman
              </a>
            </p>

            {/* <p className="mb-1">
              <Link
                to="https://www.google.com/maps/place/ i

/@25.262923,55.332992,17z/data=!3m1!4b1!4m6!3m5!1s0x3e5f15762efb266b:0xd292287ae71f2942!8m2!3d25.262923!4d55.332992!16s%2Fg%2F11y3kdjjcz?entry=ttu&g_ep=EgoyMDI1MDcyMy4wIKXMDSoASAFQAw%3D%3D"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white text-decoration-none"
              >
                UAE Dubai United Arab Emirates
              </Link>
            </p> */}

            <p className="mb-1">
              <a
                href="https://www.google.com/maps/place/Ojis+Car+Rental/@23.5788623,58.3552002,17z/data=!3m1!4b1!4m6!3m5!1s0x3e8e0187096e0ceb:0xa9676e8120255a8c!8m2!3d23.5788623!4d58.3552002!16s%2Fg%2F11yldc2nt2?entry=ttu&g_ep=EgoyMDI1MTAyMi4wIKXMDSoASAFQAw%3D%3D"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white text-decoration-none"
              >
                – Muscat, Oman
              </a>
            </p>


            {/* Phone */}
            <p className="mb-1">
              <FaPhoneAlt className="me-2" />
              <Link
                to={`tel:${contact?.phone}`}
                className="text-white text-decoration-none"
              >
                {contact?.phone}
              </Link>
            </p>

            {/* WhatsApp */}
            <p className="mb-1">
              <FaWhatsapp className="me-2" />
              <Link
                to={`https://wa.me/${contact?.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white text-decoration-none"
              >
                {contact?.whatsapp}
              </Link>
            </p>

            {/* Email */}
            <p className="mb-3">
              <FaEnvelope className="me-2" />
              <Link
                to={`mailto:${contact?.email}`}
                className="text-white text-decoration-none"
              >
                {contact?.email}
              </Link>
            </p>
          </Col>

          {/* Column 5: Follow Us */}
          <Col
            xs={12}
            lg={2}
            className="order-5 text-center text-lg-start footer-section"
          >
            <h6 className="fw-bold mb-2" style={{ color: "#BF282A" }}>
              Follow Us
            </h6>
            <div className="d-flex  justify-content-lg-start gap-3 footer-section footer-section1">
              <Link
                onClick={() => openLink(contact?.facebook)}
                className="text-white fs-5"
              >
                <FaFacebookF />
              </Link>
              <Link
                onClick={() => openLink(contact?.instagram)}
                className="text-white fs-5"
              >
                <FaInstagram />
              </Link>
              <Link
                onClick={() => openLink(contact?.youtube)}
                className="text-white fs-5"
              >
                <FaYoutube />
              </Link>
              <Link
                onClick={() => openLink(contact?.tiktok)}
                className="text-white fs-5"
              >
                <FaTiktok />
              </Link>
              <Link
                onClick={() => openLink(contact?.linkedin)}
                className="text-white fs-5"
              >
                <FaLinkedin />
              </Link>

              <Link
                onClick={() => openLink(contact?.twitter)}
                className="text-white fs-5"
              >
                <FaXTwitter />
              </Link>


            </div>
          </Col>

          {/*coloumn 6: Avaiable at */}
          <Col
            xs={12}
            lg={2}
            className="order-5 text-center text-lg-start footer-section available-supported-section"
          >
            <h6 className="fw-bold mb-2 " style={{ color: "#BF282A" }}>
              Availible At
            </h6>
            <div className="d-flex justify-content-lg-start gap-2 footer-section footer-section1">
              <a
                href="https://play.google.com/store/apps/details?id=com.appic.ojis"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white fs-5"
              >
                <img
                  src={img1}
                  alt="Play Store"
                  height="35"
                  style={{ borderRadius: "8px" }}
                />
              </a>

              <a
                href="https://apps.apple.com/gb/app/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white fs-5"
              >
                <img
                  src={img2}
                  alt="App Store"
                  height="35"
                  style={{ borderRadius: "8px" }}
                />
              </a>
            </div>
          </Col>

          {/*coloumn 6: Supported by */}
          {/* <Col
            xs={12}
            lg={2}
            className="order-5 text-center text-lg-start footer-section available-supported-section"
          >
            <h6 className="fw-bold mb-2" style={{ color: "#BF282A" }}>
              Supported By
            </h6>
            <div className="d-flex justify-content-lg-start gap-3 footer-section footer-section1">
              <Link
                onClick={() => openLink("https://merchant.tabby.ai/auth")}
                className="text-white fs-5"
              >
                <img
                  src={img3}
                  alt=""
                  height="35"
                  style={{ borderRadius: "14px" }}
                  available-supported-section
                />
              </Link>
              <Link
                onClick={() =>
                  openLink(
                    "https://checkout-pm.tamara.co/login?redirectFrom=%2Fcheckout"
                  )
                }
                className="text-white fs-5"
              >
                <img
                  src={img4}
                  alt=""
                  height="35"
                  style={{ borderRadius: "14px" }}
                />
              </Link>
            </div>
          </Col> */}
        </Row>

        <hr className="border-top border-light mt-4" />
        <div className="text-center">
          <small>
            &copy; {new Date().getFullYear()} Ojis Car Rental Oman. All rights reserved.
          </small>
        </div>
      </Container>
      <style>{`
        .custom-hover-#BF282A:hover,
        .custom-hover-#BF282A:focus,
        .custom-hover-#BF282A:active {
          background-color: #ffc107 !important;
          color: #000 !important;
          border-color: #ffc107 !important;
        }
      `}</style>
    </footer>
  );
}
