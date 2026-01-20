import React, { useState, useEffect } from "react";
import "./socialIcons.css";
import {
  FaFacebookF,
  FaYoutube,
  FaInstagram,
  FaTiktok,
  FaWhatsapp,
  FaLinkedin,

} from "react-icons/fa";
import API_BASE_URL from "../config";
import { FaXTwitter } from "react-icons/fa6";

const SocialIcons = () => {
  const [contact, setContact] = useState(null);
  const [whatsClicked, setWhatsClicked] = useState(false);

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

  const handleWhatsAppClick = () => {
    setWhatsClicked(true);
    setTimeout(() => {
      if (contact?.whatsapp) {
        window.open(`https://wa.me/${contact.whatsapp}`, "_blank");
      }
    }, 200);
  };

  return (
    <>
      {/* Left Side - WhatsApp */}
      <div className="whatsapp-icon" onClick={handleWhatsAppClick}>
        <div className={`icon-wrapper ${whatsClicked ? "clicked" : ""}`}>
          <FaWhatsapp className="icon" />
        </div>
      </div>

      {/* Right Side - Other Socials */}
      <div className="social-icons">
        <div
          className="icon-wrapper facebook"
          onClick={() => openLink(contact?.facebook)}
        >
          <FaFacebookF className="icon" />
        </div>

        <div
          className="icon-wrapper instagram"
          onClick={() => openLink(contact?.instagram)}
        >
          <FaInstagram className="icon" />
        </div>

        <div
          className="icon-wrapper tiktok"
          onClick={() => openLink(contact?.tiktok)}
        >
          <FaTiktok className="icon" />
        </div>

        <div
          className="icon-wrapper youtube"
          onClick={() => openLink(contact?.youtube)}
        >
          <FaYoutube className="icon" />
        </div>
<div
  className="icon-wrapper linkedin"
  onClick={() => openLink(contact?.linkedin)}
>
  <FaLinkedin className="icon" />
</div>

<div
  className="icon-wrapper twitter"
  onClick={() => openLink(contact?.twitter)}
>
  <FaXTwitter 
    className="icon" 
    style={{ backgroundColor: "black", color: "white", borderRadius: "4px", padding: "4px" }} 
    size={24} // optional, adjust size
  />
</div>
      </div>
    </>
  );
};

export default SocialIcons;
