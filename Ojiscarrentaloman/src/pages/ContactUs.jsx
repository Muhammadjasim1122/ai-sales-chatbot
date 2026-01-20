import React, { useState, useEffect } from "react";
import NavBar from "../components/Navbar";
import Footer from "../components/Footer";
import { FaFacebookF, FaInstagram } from "react-icons/fa";
import { FaTiktok } from "react-icons/fa6";
import { CiLocationOn } from "react-icons/ci";
import { FaPhoneAlt } from "react-icons/fa";
import { IoMailSharp } from "react-icons/io5";
import {  FaLinkedin } from "react-icons/fa";
import SocialIcons from "../components/SocialIcons";
import mainImage from "../assets/omanbuildimg.jpg";
import HeroSection from "../components/HeroSection";
import { FaXTwitter } from "react-icons/fa6";
import { useContact } from "../context/CreateContext";
import API_BASE_URL from "../config";

export default function AboutUsPage() {
  const [contact, setContact] = useState(null);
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
    <>
      <NavBar />
      <HeroSection title="Let's Connect" backgroundImage={mainImage} />
      <div className="bg-black">
        <div className="container">
          <div className="row g-0 custom-height">
            {/* Left Black Section */}
            <div className="col-12 col-md-6 d-flex align-items-center justify-content-center bg-black text-white">
              <div style={{ padding: "30px", maxWidth: "600px" }}>
                <h2 className="fw-bold mb-3">
                  Our Location and Contact Details
                </h2>

                <p className="mb-4">
                  <a
                    // href="https://www.google.com/maps/place/Alraee Aldahabi+Car+Rental+Dubai/@25.262923,55.332992,17z/data=!3m1!4b1!4m6!3m5!1s0x3e5f15762efb266b:0xd292287ae71f2942!8m2!3d25.262923!4d55.332992!16s%2Fg%2F11y3kdjjcz?entry=ttu&g_ep=EgoyMDI1MDcyMy4wIKXMDSoASAFQAw%3D%3D"
                                        href="https://www.google.com/maps/place/Ojis+Car+Rental/@23.5788623,58.3552002,17z/data=!3m1!4b1!4m6!3m5!1s0x3e8e0187096e0ceb:0xa9676e8120255a8c!8m2!3d23.5788623!4d58.3552002!16s%2Fg%2F11yldc2nt2?entry=ttu&g_ep=EgoyMDI1MTAyMi4wIKXMDSoASAFQAw%3D%3D"

                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-decoration-none text-white d-flex align-items-start"
                    style={{ fontSize: "15px" }}
                  >
                    <span
                      style={{
                        marginRight: "8px",
                        color: "#BF282A",
                        fontSize: "30px",
                      }}
                    >
                      <CiLocationOn />
                    </span>
                    <span>
                      {/* Ojis Car Rental Dubai

- Premium & Luxury Car Rental in
                      Dubai

 <br />
                      DBC Building - Al Khabaisi - UAE Dubai

 United Arab
                      Emirates */}
     – Premium & Luxury Car Rental in Muscat, Oman
                    </span>
                  </a>
                </p>

                <p className="mb-4">
                  <a
                    href={`tel:${contact?.phone}`}
                    className="text-white text-decoration-none d-flex align-items-start"
                    style={{ fontSize: "15px" }}
                  >
                    <span
                      style={{
                        marginRight: "8px",
                        color: "#BF282A",
                        fontSize: "20px",
                      }}
                    >
                      <FaPhoneAlt />
                    </span>
                    <span>{contact?.phone}</span>
                  </a>
                </p>

                <p className="mb-4">
                  <a
                    href={`mailto:${contact?.email}`}
                    className="text-white text-decoration-none d-flex align-items-start"
                    style={{ fontSize: "15px" }}
                  >
                    <span
                      style={{
                        marginRight: "8px",
                        color: "#BF282A",
                        fontSize: "20px",
                      }}
                    >
                      <IoMailSharp />
                    </span>
                    <span>{contact?.email}</span>
                  </a>
                </p>

                <h2 className="fw-bold mb-3 text-center">Follow Us</h2>
                <div className="d-flex gap-3">
                  <a
                    onClick={() => openLink(contact?.facebook)}
                    className="icon-link"
                  >
                    <FaFacebookF className="social-icon" />
                  </a>
                  <a
                    onClick={() => openLink(contact?.instagram)}
                    className="icon-link"
                  >
                    <FaInstagram className="social-icon" />
                  </a>
                  <a
                    onClick={() => openLink(contact?.tiktok)}
                    className="icon-link"
                  >
                    <FaTiktok className="social-icon" />
                  </a>
                  {/* LinkedIn */}
<a
  onClick={() => openLink(contact?.linkedin)}
  className="icon-link "
>
  <FaLinkedin className="social-icon" />
</a>
                  
                  
  {/* Twitter / X */}
  <a
    onClick={() => openLink(contact?.twitter)}
    className="icon-link"
    style={{ cursor: "pointer" }}
  >
    <FaXTwitter className="social-icon" />
  </a>
                </div>
              </div>
            </div>
            <div className="col-12 col-md-6">
              <div className="map-container">
                <iframe
                  // src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3608.2277486384696!2d55.332992!3d25.262922999999997!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f15762efb266b%3A0xd292287ae71f2942!2sAlraee Aldahabi%20Car%20Rental%20Dubai!5e0!3m2!1sen!2s!4v1753685682486!5m2!1sen!2s"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3656.7098448584748!2d58.35520019999999!3d23.578862299999997!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e8e0187096e0ceb%3A0xa9676e8120255a8c!2sOjis%20Car%20Rental!5e0!3m2!1sen!2s!4v1761632575367!5m2!1sen!2s"
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "100%",
                    border: 0,
                    borderRadius: "0",
                  }}
                  loading="lazbookings@Ojiscarrental.com"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen=""
                ></iframe>

              </div>
            </div>
          </div>
        </div>
      </div>
      <SocialIcons />

      <Footer />

      {/* Custom Styles */}
      <style>{`
        .custom-height {
          height: 60vh;
        }

        @media (max-width: 767.98px) {
          .custom-height {
            height: auto;
          }
        }

        .map-container {
          position: relative;
          height: 100%;
          min-height: 300px;
        }

        .social-icon {
          font-size: 40px;
          background-color: white;
          border-radius: 50%;
          padding: 10px;
          color: black;
          transition: all 0.3s ease;
        }

        .icon-link:hover .social-icon {
          background-color: #BF282A;
          color: black;
        }

        a {
          transition: color 0.2s ease;
        }

        a:hover {
          color: #BF282A !important;
        }
      `}</style>
    </>
  );
}
