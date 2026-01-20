import React, { useState, useEffect } from "react";
import {
  Card,
  Button,
  Row,
  Col,
  Carousel,
  Modal,
  Form,
  Alert,
} from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import { GiCarDoor } from "react-icons/gi";
import {
  BsFillPersonFill,
  BsBriefcaseFill,
  BsCheckCircleFill,
  BsSpeedometer2,
  BsTruck,
  BsWhatsapp,
  BsTelephoneFill,
} from "react-icons/bs";
import "./carBadge.css";
import { useContact } from "../context/CreateContext";

export default function CarBadge({ car }) {
  if (!car) return null;
  const contact = useContact();
  const navigate = useNavigate();

  const [showModal, setShowModal] = useState(false);
  const [showLoginAlert, setShowLoginAlert] = useState(false);
  const [pickupDate, setPickupDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [pickupLocation, setPickupLocation] = useState("");
  const [dropoffLocation, setDropoffLocation] = useState("");
  const [pickupAddressType, setPickupAddressType] = useState("Self Pickup");
  const [pickupAddress, setPickupAddress] = useState(
    "Near Palm Tree Roundabout, Muscat 112, Oman"
  );
  const [returnAddressType, setReturnAddressType] = useState("Self Return");
  const [returnAddress, setReturnAddress] = useState(
    "Near Palm Tree Roundabout, Muscat 112, Oman"
  );
  const [pickupStartTime, setPickupStartTime] = useState("");
  const [pickupEndTime, setPickupEndTime] = useState("");

  const handleCloseModal = () => setShowModal(false);
  const handleCloseLoginAlert = () => setShowLoginAlert(false);
  const [eHours, seteHours] = useState(0);
  const calculateeHours = (start, end) => {
    if (!start || !end) return 0;

    // Convert to Date objects (using today's date just for calculation)
    const startTime = new Date(`1970-01-01T${start}:00`);
    const endTime = new Date(`1970-01-01T${end}:00`);

    // If end time is next day
    if (endTime < startTime) {
      endTime.setDate(endTime.getDate() + 1);
    }

    // Difference in milliseconds → hours
    const diffHours = (endTime - startTime) / (1000 * 60 * 60);

    // Calculate extra beyond 8 hours
    return diffHours > 8 ? diffHours - 8 : 0;
  };

  useEffect(() => {
    // console.log("Pickup Start Time:", pickupStartTime);
    // console.log("Pickup End Time:", pickupEndTime);
    const extra = calculateeHours(pickupStartTime, pickupEndTime);
    seteHours(extra);
  }, [pickupStartTime, pickupEndTime]);
  // console.log("Extra Hours:", eHours);

  // Check if user is logged in
  const handleBookNowClick = () => {
    const userId = localStorage.getItem("userID");

    if (!userId || userId === "") {
      // User is not logged in, show login alert
      setShowLoginAlert(true);
    } else {
      // User is logged in, show booking modal
      setShowModal(true);
    }
  };

  const handleLoginRedirect = () => {
    setShowLoginAlert(false);
    navigate("/login"); // Redirect to login page
  };

  return (
    <div className="car-card rounded-4 shadow-sm h-100 d-flex flex-column justify-content-between border hoveroncard">
      <Link
        to={`/car/${car.name.toLowerCase().replace(/\s+/g, "-")}?id=${car.id}`}
        className="text-decoration-none"
      >
       <Carousel indicators controls className="rounded overflow-hidden">
          {car.images.map((img, idx) => (
            <Carousel.Item key={idx}>
              <img
                src={img}
                alt={`${car.name}-${idx}`}
                className="d-block w-100 responsive-img"
              />
            </Carousel.Item>
          ))}
        </Carousel>
      </Link>

      <div className="mt-3 p-2">
        <div className="d-flex align-items-center mb-2">
          {car.logo && (
            <img
              src={car.logo}
              alt="car-logo"
              style={{ height: "30px", width: "auto", marginRight: "10px" }}
            />
          )}
          <Link
            // to={`/car/${car.name.toLowerCase().replace(/\s+/g, "-")}`}
            className="text-dark text-decoration-none"
          >
            <h5 className="fw-bold m-0 car-name">{car.name}</h5>
          </Link>
        </div>

        <div className="d-flex justify-content-between small text-success mb-1">
          <span>
            <BsCheckCircleFill className="me-1" /> No hidden charges
          </span>
          <span className="text-dark">Price per day</span>
        </div>

<div className="d-flex justify-content-between small text-success mb-1">
  <span>
    <BsCheckCircleFill className="me-1" /> No Deposit
  </span>
  <span className="text-dark">
    OMR {car.price ? Number(car.price).toFixed(3) : "0.00"}
  </span>
</div>

        {/* <div className="d-flex justify-content-between small text-success mb-1">
          <span>
            <BsCheckCircleFill className="me-1" /> No Deposit
          </span>
          <span className="text-dark">OMR {car.price}</span>
        </div> */}

        {/* <div className="d-flex justify-content-between small mb-1">
          <span>
            <BsSpeedometer2 className="me-1" /> {car.km} km for 1 day
          </span>
        </div> */}
        <div className="d-flex justify-content-between small mb-2">
          <span>
            <BsTruck className="me-1" /> {car.delivery}
          </span>
        </div>

        <div className="d-flex flex-wrap gap-2 mb-2">
          {/* <span
            className="d-flex align-items-center gap-1 border rounded px-2 py-1 text-dark"
            style={{ borderColor: "#ccc" }}
          >
            <GiCarDoor /> {car.doors}
          </span> */}
          <span
            className="d-flex align-items-center gap-1 border rounded px-2 py-1 text-dark"
            style={{ borderColor: "#ccc" }}
          >
            <BsFillPersonFill /> {car.seats}
          </span>
          <span
            className="d-flex align-items-center gap-1 border rounded px-2 py-1 text-dark"
            style={{ borderColor: "#ccc" }}
          >
            <BsBriefcaseFill /> {car.luggage}
          </span>
          <span
            className="d-flex align-items-center gap-1 border rounded px-2 py-1 text-dark"
            style={{ borderColor: "#ccc" }}
          >
            {car.type}
          </span>
        </div>
      </div>

  

      <div className="d-flex gap-2 px-2 pb-3">
        <button className="w-40 badge-button3" onClick={handleBookNowClick}>
          Book Now
        </button>

        <a
          href={`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(
            "Hi, I'm contacting you through https://Ojis Car Rental Oman/. I'd like to inquire about"
          )}`}
          target="_blank"
          rel="noreferrer"
          className="w-40 badge-button1"
        >
          <BsWhatsapp className="me-1" /> WhatsApp
        </a>

        <a href={`tel:${contact.phone}`} className="w-40 badge-button2">
          <BsTelephoneFill className="me-1" /> Call Us
        </a>
      </div>

      {/* Login Alert Modal */}
      <Modal show={showLoginAlert} onHide={handleCloseLoginAlert} centered>
        <Modal.Header closeButton>
          <Modal.Title className="text-dark fw-bold">
            Login Required
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Alert variant="warning" className="mb-0">
            <Alert.Heading>Please login to continue</Alert.Heading>
            <p>
              You need to be logged in to book a car. Please login or create an
              account to proceed with your booking.
            </p>
          </Alert>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleCloseLoginAlert}>
            Cancel
          </Button>
          <Button
            style={{ backgroundColor: "#FFC10A", border: "none" }}
            onClick={handleLoginRedirect}
          >
            Go to Login
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Booking Modal */}
      <Modal show={showModal} onHide={handleCloseModal} size="lg" centered>
        <Modal.Header closeButton>
          <Modal.Title className="text-dark fw-bold">
            Car Rental Details
          </Modal.Title>
        </Modal.Header>

        <Modal.Body>
          {/* pickup section */}
          <div className="mb-4">
            <h5 className="fw-bold" style={{ color: "#FFC10A" }}>
              {/* Pick-Up Details */}
            </h5>
            <Form.Group controlId="pickupDate" className="mb-3">
              <Form.Label className="fw-bold">Pick-Up Date</Form.Label>
              <Form.Control
                type="date"
                value={pickupDate}
                onChange={(e) => setPickupDate(e.target.value)}
              />
            </Form.Group>

              <Form.Group controlId="pickupStartTime" className="mb-3">
              <Form.Label className="fw-bold">Pick Up Time </Form.Label>
              <Form.Control
                type="time"
                value={pickupStartTime}
                onChange={(e) => setPickupStartTime(e.target.value)}
              />
            </Form.Group>

            <Form.Group controlId="pickupLocation" className="mb-3">
              <Form.Label className="fw-bold">Pick-Up Location</Form.Label>
              <Form.Control
                as="select"
                value={pickupLocation}
                onChange={(e) => setPickupLocation(e.target.value)}
              >
                <option value="">-- Select Pick-Up Location --</option>
                <option value="Muscat Airport">Muscat Airport</option>
                <option value="Muscat City">Muscat City</option>
              </Form.Control>
            </Form.Group>

            <Form.Group controlId="pickupAddressType" className="mb-3">
              <Form.Label className="fw-bold">Pick-Up Type</Form.Label>
              <Form.Control
                as="select"
                value={pickupAddressType}
                onChange={(e) => setPickupAddressType(e.target.value)}
              >
                <option value="self">Self Pickup</option>
                <option value="Delivery">Delivery</option>
              </Form.Control>
            </Form.Group>

            {pickupAddressType === "Delivery" && (
              <Form.Group controlId="pickupAddress" className="mb-3">
                <Form.Label className="fw-bold">Delivery Address</Form.Label>
                <Form.Control
                  type="text"
                  value={pickupAddress}
                  onChange={(e) => setPickupAddress(e.target.value)}
                  placeholder="Enter Delivery address"
                />
              </Form.Group>
            )}
            {pickupAddressType === "self" && (
              <Form.Group controlId="pickupAddressStatic" className="mb-3">
                <Form.Label className="fw-bold">Pickup Address</Form.Label>
                <Form.Control
                  type="text"
                  value="Near Palm Tree Roundabout, Muscat 112, Oman"
                  readOnly
                />
              </Form.Group>
            )}
          </div>

          {/* time section */}
          <div className="mb-4">
            <h5 className="fw-bold" style={{ color: "#FFC10A" }}>
              {/* Pick-Up/Delivery */}
            </h5>
          

           
          </div>

          {/* return section */}
          <div>
            <h5 className="fw-bold" style={{ color: "#FFC10A" }}>
              {/* Drop Off Details */}
            </h5>
            <Form.Group controlId="returnDate" className="mb-3">
              <Form.Label className="fw-bold">Drop Off Date</Form.Label>
              <Form.Control
                type="date"
                value={returnDate}
                onChange={(e) => setReturnDate(e.target.value)}
                min={pickupDate}
              />
            </Form.Group>

             <Form.Group controlId="pickupEndTime" className="mb-3">
              <Form.Label className="fw-bold">Drop Off Time </Form.Label>
              <Form.Control
                type="time"
                value={pickupEndTime}
                onChange={(e) => setPickupEndTime(e.target.value)}
              />
            </Form.Group>
            <Form.Group controlId="dropoffLocation" className="mb-3">
              <Form.Label className="fw-bold">Drop-Off Location</Form.Label>
              <Form.Control
                as="select"
                value={dropoffLocation}
                onChange={(e) => setDropoffLocation(e.target.value)}
              >
                <option value="">-- Select Drop-Off Location --</option>
                <option value="Muscat Airport">Muscat Airport</option>
                <option value="Muscat City">Muscat City</option>
              </Form.Control>
            </Form.Group>

            <Form.Group controlId="returnAddressType" className="mb-3">
              <Form.Label className="fw-bold">Drop Off Type</Form.Label>
              <Form.Control
                as="select"
                value={returnAddressType}
                onChange={(e) => setReturnAddressType(e.target.value)}
              >
                <option value="self">Self Return</option>
                <option value="Collect">Collect</option>
              </Form.Control>
            </Form.Group>

            {returnAddressType === "Collect" && (
              <Form.Group controlId="returnAddress" className="mb-3">
                <Form.Label className="fw-bold">Return Address</Form.Label>
                <Form.Control
                  type="text"
                  value={returnAddress}
                  onChange={(e) => setReturnAddress(e.target.value)}
                  placeholder="Enter return address"
                />
              </Form.Group>
            )}
            {returnAddressType === "self" && (
              <Form.Group controlId="returnAddressStatic" className="mb-3">
                <Form.Label className="fw-bold">Drop Off Address</Form.Label>
                <Form.Control
                  type="text"
                  value="Near Palm Tree Roundabout, Muscat 112, Oman"
                  readOnly
                />
              </Form.Group>
            )}
          </div>
        </Modal.Body>

        <Modal.Footer>
          <Button variant="secondary" onClick={handleCloseModal}>
            Close
          </Button>

          <Link
            to={{
              pathname: "/fair",
            }}
            state={{
              pickupDate,
              returnDate,
              pickupStartTime,
              pickupEndTime,
              pickupLocation,
              dropoffLocation,
              pickupAddressType,
              pickupAddress,
              returnAddressType,
              returnAddress,
              carName: car.name,
              carMake: car.make,
carImage: car.images[0],
              price: car.price,
              carId: car.id,
              type: car.type,
              // type: "SUV",
              eHours: eHours,
            }}
            onClick={handleCloseModal}
          >
            <Button style={{ backgroundColor: "#FFC10A", border: "none" }}>
              Confirm
            </Button>
          </Link>
        </Modal.Footer>
      </Modal>
    </div>
  );
}
