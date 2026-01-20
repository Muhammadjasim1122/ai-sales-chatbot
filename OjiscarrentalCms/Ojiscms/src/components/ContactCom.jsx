import React, { useState, useEffect } from "react";
import { Card, Form, Button } from "react-bootstrap";
import API_BASE_URL from "../config";
import axios from "axios";

import {
  // FaMapMarkerAlt,
  FaEnvelope,
  FaPhoneAlt,
  FaInstagram,
  FaWhatsapp,
  FaFacebook,
  FaYoutube,
  FaLinkedin ,
} from "react-icons/fa";
import { AiFillTikTok } from "react-icons/ai";

function ContactCom() {
  // State for contact form
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    message: "",
  });

  //   useEffect(() => {
  //     fetch(`${API_BASE_URL}/api/test`)
  //         .then(response => response.json())
  //         .then(data => setMessage(data.message))
  //         .catch(error => console.error("Error fetching data:", error));
  // }, []);

  // State for contact information
  const [contactInfo, setContactInfo] = useState({
    // headquarters: "",
    email: "",
    phone: "",
    instagram: "",
    tiktok: "",
    whatsapp: "",
    facebook: "",
    youtube: "",
    linkedin:"",
  });
  const [latestContact, setLatestContact] = useState(null);
  const fetchLatestContact = async () => {
    try {
      const response = await axios.get(
        `${API_BASE_URL}/api/contact/getlatestcontact`
      );
      setContactInfo(response.data.data); // Store the latest contact in state
      console.log("✅ Latest Contact Data:", response.data);
    } catch (error) {
      console.error("❌ Error fetching latest contact:", error);
    }
  };
  useEffect(() => {
    console.log("✅ contactInfo:", contactInfo);
    fetchLatestContact();
  }, []);

  // State for edit mode
  const [isEditing, setIsEditing] = useState(false);

  // Handle changes in the contact form
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  // Handle changes in the contact information form
  const handleContactInfoChange = (e) => {
    const { name, value } = e.target;
    setContactInfo({
      ...contactInfo,
      [name]: value,
    });
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Form Submitted Successfully!");
    console.log("Submitted Data:", formData);
  };

  // Save contact information
  const handleSaveContactInfo = async (e) => {
    e.preventDefault();
    const url = `${API_BASE_URL}/api/contact/addcontact`;
    console.log("🔗 API Request URL:", url);
    try {
      const response = await axios.post(
        `${API_BASE_URL}/api/contact/addcontact`,
        contactInfo
      );
      alert(response.data.message);
    } catch (error) {
      console.error("❌ Error submitting form:", error);
      alert("Failed to submit form!");
    }
    console.log("Saved Contact Info:", contactInfo);
    setIsEditing(false);
  };

  return (
    <>
      <Card className="shadow-sm mb-4">
        <Card.Body>
          <h2 className="fw-bold mb-0 text-start">Contact Information</h2>
          {/* <p style={{ fontSize: "19px", fontWeight: "bold" }} className="text-center">
            If you are passionate about MKV technology and luxury cars, you're in the right place.
          </p> */}
        </Card.Body>
      </Card>

      <div className="row mx-4">
        {/* Contact Information Section */}
        <div className="col-md-12">
          <Card className="shadow-lg">
            <Card.Body>
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h6
                  className="fw-bold text-uppercase"
                  style={{ color: "black", fontSize: "20px" }}
                >
                  Contact Information
                </h6>
                <Button
                  onClick={() => setIsEditing(!isEditing)}
                  className="mybgcolor"
                >
                  {isEditing ? "Cancel" : "Edit"}
                </Button>
              </div>

              {isEditing ? (
                // Edit Mode Form
                <Form>
                  {/* <Form.Group className="mb-3">
                    <Form.Label>Headquarters</Form.Label>
                    <Form.Control
                      type="text"
                      name="headquarters"
                      value={contactInfo.headquarters}
                      onChange={handleContactInfoChange}
                    />
                  </Form.Group> */}
                  <Form.Group className="mb-3">
                    <Form.Label>Email</Form.Label>
                    <Form.Control
                      type="email"
                      name="email"
                      value={contactInfo.email}
                      onChange={handleContactInfoChange}
                    />
                  </Form.Group>
                  <Form.Group className="mb-3">
                    <Form.Label>Phone</Form.Label>
                    <Form.Control
                      type="number"
                      name="phone"
                      value={contactInfo.phone}
                      onChange={handleContactInfoChange}
                    />
                  </Form.Group>
                  <Form.Group className="mb-3">
                    <Form.Label>YouTube</Form.Label>
                    <Form.Control
                      type="text"
                      name="youtube"
                      value={contactInfo.youtube}
                      onChange={handleContactInfoChange}
                    />
                  </Form.Group>
                  <Form.Group className="mb-3">
                    <Form.Label>Instagram</Form.Label>
                    <Form.Control
                      type="text"
                      name="instagram"
                      value={contactInfo.instagram}
                      onChange={handleContactInfoChange}
                    />
                  </Form.Group>
                  <Form.Group className="mb-3">
                    <Form.Label>TikTok</Form.Label>
                    <Form.Control
                      type="text"
                      name="tiktok"
                      value={contactInfo.tiktok}
                      onChange={handleContactInfoChange}
                    />
                  </Form.Group>
                  <Form.Group className="mb-3">
                    <Form.Label>Whatsapp No</Form.Label>
                    <Form.Control
                      type="number"
                      name="whatsapp"
                      value={contactInfo.whatsapp}
                      onChange={handleContactInfoChange}
                    />
                  </Form.Group>
                  <Form.Group className="mb-3">
                    <Form.Label>Facebook</Form.Label>
                    <Form.Control
                      type="text"
                      name="facebook"
                      value={contactInfo.facebook}
                      onChange={handleContactInfoChange}
                    />
                  </Form.Group>
                   <Form.Group className="mb-3">
                    <Form.Label>linkedin</Form.Label>
                    <Form.Control
                      type="text"
                      name="linkedin"
                      value={contactInfo.linkedin}
                      onChange={handleContactInfoChange}
                    />
                  </Form.Group>
                  <Button className="mybgcolor" onClick={handleSaveContactInfo}>
                    Save
                  </Button>
                </Form>
              ) : (
                // Display Mode
                <ul className="list-unstyled p-0 m-0">
                  {/* <li className="mb-4">
                    <div className="d-flex align-items-start">
                      <div className="me-3 mt-1">
                        <FaMapMarkerAlt className="fs-3 text-danger" />
                      </div>
                      <div>
                        <h5 className="mb-1 fw-semibold text-dark">
                          Headquarters
                        </h5>
                        <p className="mb-0 text-muted">
                          {contactInfo.headquarters}
                        </p>
                      </div>
                    </div>
                  </li> */}
                  <li className="mb-4">
                    <div className="d-flex align-items-start">
                      <div className="me-3 mt-1">
                        <FaEnvelope className="fs-3 text-primary" />
                      </div>
                      <div>
                        <h5 className="mb-1 fw-semibold text-dark">Email</h5>
                        <p className="mb-0 text-muted">{contactInfo.email}</p>
                      </div>
                    </div>
                  </li>
                  <li className="mb-4">
                    <div className="d-flex align-items-start">
                      <div className="me-3 mt-1">
                        <FaPhoneAlt className="fs-3 text-success" />
                      </div>
                      <div>
                        <h5 className="mb-1 fw-semibold text-dark">
                          Phone Number
                        </h5>
                        <p className="mb-0 text-muted">{contactInfo.phone}</p>
                      </div>
                    </div>
                  </li>
                  <li className="mb-4">
                    <div className="d-flex align-items-start">
                      <div className="me-3 mt-1">
                        <FaYoutube className="fs-3 text-danger" />
                      </div>
                      <div>
                        <h5 className="mb-1 fw-semibold text-dark">Youtube</h5>
                        <p className="mb-0 text-muted">{contactInfo.youtube}</p>
                      </div>
                    </div>
                  </li>
                  <li className="mb-4">
                    <div className="d-flex align-items-start">
                      <div className="me-3 mt-1">
                        <FaInstagram className="fs-3 text-danger" />
                      </div>
                      <div>
                        <h5 className="mb-1 fw-semibold text-dark">
                          Instagram
                        </h5>
                        <p className="mb-0 text-muted">
                          {contactInfo.instagram}
                        </p>
                      </div>
                    </div>
                  </li>
                  <li className="mb-4">
                    <div className="d-flex align-items-start">
                      <div className="me-3 mt-1">
                        <AiFillTikTok className="fs-3 " />
                      </div>
                      <div>
                        <h5 className="mb-1 fw-semibold text-dark">TikTok</h5>
                        <p className="mb-0 text-muted">{contactInfo.tiktok}</p>
                      </div>
                    </div>
                  </li>
                  <li className="mb-4">
                    <div className="d-flex align-items-start">
                      <div className="me-3 mt-1">
                        <FaWhatsapp className="fs-3 text-success" />
                      </div>
                      <div>
                        <h5 className="mb-1 fw-semibold text-dark">WhatsApp</h5>
                        <p className="mb-0 text-muted">
                          {contactInfo.whatsapp}
                        </p>
                      </div>
                    </div>
                  </li>
                  <li className="mb-4">
                    <div className="d-flex align-items-start">
                      <div className="me-3 mt-1">
                        <FaFacebook className="fs-3 text-primary" />
                      </div>
                      <div>
                        <h5 className="mb-1 fw-semibold text-dark">Facebook</h5>
                        <p className="mb-0 text-muted">
                          {contactInfo.facebook}
                        </p>
                      </div>
                    </div>
                  </li>

                    <li className="mb-4">
  <div className="d-flex align-items-start">
    <div className="me-3 mt-1">
      <FaLinkedin className="fs-3 text-primary" /> {/* ✅ Correct icon */}
    </div>
    <div>
      <h5 className="mb-1 fw-semibold text-dark">LinkedIn</h5>
      <p className="mb-0 text-muted">
        {contactInfo.linkedin}
      </p>
    </div>
  </div>
</li>

                </ul>
              )}
            </Card.Body>
          </Card>
        </div>

        {/* Get In Touch Form Section */}
        {/* <div className="col-md-6">
          <Card className="shadow-lg">
            <Card.Body>
              <h6 className="fw-bold text-uppercase" style={{ color: "black", fontSize: "20px" }}>
                Get In Touch
              </h6>
              <p className="text-dark" style={{ fontSize: "20px" }}>
                We'd love to hear from you
              </p>
              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3">
                  <Form.Label>Full Name</Form.Label>
                  <Form.Control
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Your Name"
                    required
                  />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Email</Form.Label>
                  <Form.Control
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Your Email"
                    required
                  />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Message</Form.Label>
                  <Form.Control
                    as="textarea"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    placeholder="Your Message"
                    required
                  />
                </Form.Group>
                <Button type="submit" style={{ backgroundColor: "#e78f13", color: "white" }}>
                  Submit
                </Button>
              </Form>
            </Card.Body>
          </Card>
        </div> */}
      </div>
    </>
  );
}

export default ContactCom;
