import React, { useState, useEffect } from "react";
import NavBar from "../components/Navbar";
import { useParams, useLocation, useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import Footer from "../components/Footer";
import CarGrid from "../components/CarGrid";
import CarGridForCarDetailsPage from "../components/CarGridForCarDetailsPage";
import SocialIcons from "../components/SocialIcons";
import mainImage from "../assets/omanbuildimg.jpg";
import HeroSection from "../components/HeroSection";
import API_BASE_URL from "../config";
import { Modal, Button, Form } from "react-bootstrap";
import { Link } from "react-router-dom";

const CarDetails = () => {
  const navigate = useNavigate();
  const slugify = (text) =>
    text
      .toLowerCase()
      .replace(/\s+/g, "-")
      .replace(/[^\w-]+/g, "");
  const heading1 = "Related Products";
  const [activeIndex, setActiveIndex] = useState(0);
  const [car, setCar] = useState(null);
  const { slug } = useParams();
  const queryParams = new URLSearchParams(useLocation().search);
  const carId = queryParams.get("id");
  const [cars, setCars] = useState([]);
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

  const [loading, setLoading] = useState(true);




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
  const checkUserLogin = () => {
    const userId = localStorage.getItem('userID');
    return userId && userId.trim() !== '';
  };

  // Handle Book Now button click
  const handleBookNowClick = () => {
    if (checkUserLogin()) {
      // User is logged in, show booking modal
      // setShowModal(false);
      setShowModal(true);
    } else {
      console.log("User not logged in");
      // User is not logged in, show login alert
      setShowLoginAlert(true);
      // setShowModal(true);
    }
  };

  // Redirect to login page
  const handleLoginRedirect = () => {
    setShowLoginAlert(false);
    // Store current page URL to redirect back after login
    localStorage.setItem('redirectAfterLogin', window.location.pathname + window.location.search);
    navigate('/login'); // Change '/login' to your actual login route
  };

  useEffect(() => {
    fetch(
      `https://www.appicfleet.com/appiccar-apis-ojis/get-available-vehicles.php`
    )
      .then((res) => res.json())
      .then((data) => {
        if (data.issuccess && Array.isArray(data.data)) {
          const mappedCars = data.data.map((car) => {
  const imageArray = [
    // car.vehicle_img,
    ...(Array.isArray(car.additionalimgs)
      ? car.additionalimgs
          .map((imgObj) => imgObj.image)
          .filter((url) => !!url)
      : [])
  ];

  return {
    id: car.vehicleID,
    name: car.vehicle_name,
    type: car.type,
    images: imageArray, // ✅ now it's an array of image URLs
    price: parseFloat(car.dailyrent) || 0,
    km: car.dailyKmLimit || "Unlimited",
    delivery: "Free Delivery in Oman",
    doors: car.door,
    seats: car.seat,
    luggage: car.luggage,
    whatsapp: "+968 76768188",
    phone: "+968 76768188",
    slug: slugify(`${car.vehicle_name}`),
    make: car.make,
    model: car.model,
    termsAndConditions: car.termsAndConditions || "",
  };
});


          setCars(mappedCars);

          const matched = mappedCars.find((c) => c.id === carId);
          if (matched) {
            setCar(matched);
          }
        }
      })
      .catch((err) => {
        console.error("Error fetching cars:", err);
      })
      .finally(() => setLoading(false));
  }, [carId]);

  useEffect(() => {
    if (!car?.images?.length) return;

    const interval = setInterval(() => {
      setActiveIndex((prevIndex) =>
        prevIndex === car.images.length - 1 ? 0 : prevIndex + 1
      );
    }, 4000);

    return () => clearInterval(interval);
  }, [car]);

  if (loading) return <div className="text-center my-5">Loading...</div>;
  if (!car) return <div className="text-center my-5">Car not found</div>;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? car.images.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === car.images.length - 1 ? 0 : prev + 1));
  };

  const handleCopy = () => {
    const currentUrl = window.location.href;

    navigator.clipboard
      .writeText(currentUrl)
      .then(() => {
        alert("Link copied to clipboard!");
      })
      .catch((err) => {
        console.error("Failed to copy:", err);
      });
  };

  return (
    <>
      <NavBar />
      <HeroSection title={car.name} backgroundImage={mainImage} />
      <div className="container my-5">
        <div className="row">
          {/* Image + Thumbnails */}
          <div className="col-lg-7 position-relative">
            <div className="rounded border mb-3 position-relative">
              <img
                src={car.images[activeIndex]}
                alt={`${car.name} - Image ${activeIndex + 1}`}
                className="img-fluid w-100 rounded"
                style={{ maxHeight: "400px", objectFit: "cover" }}
              />
              
              {/* Only show navigation arrows if there are multiple images */}
              {car.images.length > 1 && (
                <>
                  {/* Left arrow */}
                  <button
                    className="btn btn-dark position-absolute top-50 start-0 translate-middle-y"
                    onClick={handlePrev}
                    style={{ opacity: 0.6 }}
                  >
                    <i className="bi bi-chevron-left fs-3"></i>
                  </button>
                  {/* Right arrow */}
                  <button
                    className="btn btn-dark position-absolute top-50 end-0 translate-middle-y"
                    onClick={handleNext}
                    style={{ opacity: 0.6 }}
                  >
                    <i className="bi bi-chevron-right fs-3"></i>
                  </button>
                </>
              )}
            </div>

            {/* Thumbnails - Only show if there are multiple images */}
            {car.images.length > 1 && (
              <div className="d-flex flex-wrap justify-content-center gap-2">
                {car.images.map((img, index) => (
                  <img
                    key={index}
                    src={img}
                    alt={`Thumbnail ${index + 1}`}
                    onClick={() => setActiveIndex(index)}
                    className={`img-thumbnail ${
                      index === activeIndex ? "border-primary border-3" : ""
                    }`}
                    style={{
                      width: "80px",
                      height: "60px",
                      objectFit: "cover",
                      cursor: "pointer",
                    }}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Description Box */}
          <div className="col-lg-5 mt-4 mt-lg-0">
            <div className="card shadow" style={{ backgroundColor: "#F5F7F8" }}>
              <div className="card-body">
                <h4 className="fw-bold">{car.name}</h4>
                <h5 className="">
                  OMR <strong>{car.price.toFixed(3)}</strong>{" "}
                  <small className="text-success">/ Day</small>
                </h5>
                
                <div className="d-flex flex-wrap gap-2 my-3">
                  <a
                    href={`https://wa.me/${car.whatsapp}`}
                    className="car-detail-button1 gap-1"
                  >
                    <i className="bi bi-whatsapp"></i> WhatsApp
                  </a>
                  <a
                    href={`tel:${car.phone}`}
                    className="car-detail-button2 gap-1"
                  >
                    <i className="bi bi-telephone"></i> Call Us
                  </a>
                  <button
                    className="w-25 badge-button3"
                    onClick={handleBookNowClick}
                  >
                    Book Now
                  </button>
                  <button
                    className="car-detail-button3 gap-1"
                    onClick={handleCopy}
                  >
                    <i className="bi bi-share-fill"></i> Share
                  </button>
                </div>
                
                <div
                  className="p-2"
                  style={{
                    border: "1px solid #DEE2E7",
                    backgroundColor: "#F5F6F8",
                  }}
                >
                  <h5 className="fw-bold mt-3">Car Description</h5>
                  <hr />
                  <p>
                    Drive the stylish and powerful {car.name}. Includes {car.km}{" "}
                    km/day, {car.delivery}. No deposit required.
                  </p>
                </div>
                
                {car.termsAndConditions && (
                  <div
                    className="p-2"
                    style={{
                      border: "1px solid #DEE2E7",
                      backgroundColor: "#F5F6F8",
                    }}
                  >
                    <h5 className="fw-bold mt-3">Terms And Conditions</h5>
                    <hr />
                    <div
                      className="terms-content"
                      dangerouslySetInnerHTML={{ __html: car.termsAndConditions }}
                    ></div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
        
        {/* Login Alert Modal */}
        <Modal show={showLoginAlert} onHide={handleCloseLoginAlert} centered>
          <Modal.Header closeButton>
            <Modal.Title className="text-dark fw-bold">
              <i className="bi bi-exclamation-circle text-warning me-2"></i>
              Login Required
            </Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <p className="mb-0">
              Please log in to your account to book this vehicle. If you don't have an account, you can create one quickly!
            </p>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={handleCloseLoginAlert}>
              Cancel
            </Button>
            <Button 
              style={{ backgroundColor: "#FFC10A", border: "none", color: "#000" }}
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
                <Form.Label className="fw-bold">Pick up Time </Form.Label>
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
              {/* <Form.Group controlId="pickupStartTime" className="mb-3">
                <Form.Label className="fw-bold">Start Time</Form.Label>
                <Form.Control
                  type="time"
                  value={pickupStartTime}
                  onChange={(e) => setPickupStartTime(e.target.value)}
                />
              </Form.Group> */}

            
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
                <Form.Label className="fw-bold">Drop Off Time</Form.Label>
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
                  <Form.Label className="fw-bold">Drop Off Address</Form.Label>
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
                carModel: car.model,
                carImage: car.images[0],
                price: car.price,
                //  type: "SUV",
                  type: car.type,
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
      <SocialIcons />
      <CarGridForCarDetailsPage />
      <Footer />
    </>
  );
};

export default CarDetails;