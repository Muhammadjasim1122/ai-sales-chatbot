import React, { useState, useEffect, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  Container,
  Row,
  Col,
  Form,
  Button,
  Card,
  Modal,
} from "react-bootstrap";
import SignatureCanvas from "react-signature-canvas";
import { useAuth } from "../context/AuthContext";

function BookingCom() {
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [paymentOption, setPaymentOption] = useState(null);
  const { user, logout } = useAuth();
  const [showModal, setShowModal] = useState(false);
  const signatureRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();
  const [bookingID, setBookingID] = useState("");
  const {
    formDataa,
    carId,
    babySeatCount,
     
phoneHolderPrice,
      chauffeurPrice,
      chauffeurTripType,
    totalRent,
    pickupAddressType,
    returnAddressType,
    vatlessrent,
    vat,
    carName,
    carMake,
    carModel,
    pickupAddress,
    pickupDate,
    pickupEndTime,
    pickupLocation,
    pickupStartTime,
    returnAddress,
    returnDate,
  } = location.state || {};
  console.log("BookingCom location.state:", location.state);
 console.log("vehicleID:", carId);

  useEffect(() => {
    if (formDataa) {
      console.log("Received booking details:", {
        formDataa,
        babySeatCount,
        totalRent,
        vatlessrent,
        vat,
      });
    }
  }, [formDataa, babySeatCount, totalRent]);

  const userID = localStorage.getItem("userID");
  console.log("UserID ====>", userID);

  const [formData, setFormData] = useState({
    email: "",
    name: "",
    phoneNumber: "",
    isChecked: false,
    residenceChecked: false,
    drivingLicenseNo: "",
    licenseExpiryDate: "",
    passportNo: "",
    passportExpiryDate: "",
    digitalSignature: "",
    emiratesIdNo: "",
    emiratesIdExpiryDate: "",
    additionalDriver: false,
    additionalDriverName: "",
    additionalDriverLicenseNo: "",
    additionalDriverLicenseExpiryDate: "",
    emiratesIdFront: "",
    emiratesIdBack: "",
    drivingLicenseFront: "",
    drivingLicenseBack: "",
    passportFront: "",
    passportBack: "",
    countryOfIssue: "",
  });

  const convertFileToBase64 = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const result = reader.result;
        const base64Data = result.split(",")[1]; // Remove the data URL prefix
        resolve(base64Data);
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  };

  const handleFileChange = async (e, fieldName) => {
    const file = e.target.files[0];
    if (file) {
      try {
        const base64 = await convertFileToBase64(file);
        setFormData((prev) => ({
          ...prev,
          [fieldName]: base64,
        }));
      } catch (error) {
        console.error("Error converting file:", error);
        alert("Failed to process file");
      }
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleOpenSignatureModal = () => setShowModal(true);
  const handleCloseSignatureModal = () => setShowModal(false);
  const handleClearSignature = () => {
    signatureRef.current.clear();
  };

  const handleSaveSignature = () => {
    const signatureDataUrl = signatureRef.current.toDataURL();
    const base64Data = signatureDataUrl.split(",")[1];
    setFormData((prev) => ({
      ...prev,
      digitalSignature: base64Data,
    }));
    setShowModal(false);
  };

  const renderSignaturePreview = () => {
    if (!formData.digitalSignature) return "Draw Signature";
    return (
      <img
        src={`data:image/png;base64,${formData.digitalSignature}`}
        alt="Signature"
        style={{ maxWidth: "100px", maxHeight: "50px", objectFit: "contain" }}
      />
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // if (!user) {
    //     alert("Please login first!");
    //     return;
    // }

    // Basic form validation
    if (!formData.email || !formData.name || !formData.phoneNumber) {
      alert("Please fill in all required fields");
      return;
    }

    // Validate documents based on residence status
    if (formData.residenceChecked) {
      if (
        !formData.emiratesIdNo ||
        !formData.emiratesIdExpiryDate ||
        !formData.drivingLicenseNo ||
        !formData.licenseExpiryDate
      ) {
        alert("Please fill all required residence information");
        return;
      }
    } else {
      if (
        !formData.drivingLicenseNo ||
        !formData.licenseExpiryDate ||
        !formData.passportNo ||
        !formData.passportExpiryDate ||
        !formData.countryOfIssue
      ) {
        alert("Please fill all required non-residence information");
        return;
      }
    }

    // Validation logic (keep your existing validation)

    const formDataPayload = new FormData();

    // Add all form fields to FormData
    formDataPayload.append('userID', userID || '');
    formDataPayload.append("babyseats", babySeatCount);
    formDataPayload.append("babycharge", babySeatCount * 15);
    formDataPayload.append("carName", carName || "");
    formDataPayload.append("carMake", carMake || "");
    formDataPayload.append("carModel", carModel || "");
    formDataPayload.append("pickupLocation", pickupLocation || "");
    formDataPayload.append(
      "delivercharge",
      pickupAddressType === "delivery" ? "100 OMR" : ""
    );
    formDataPayload.append(
      "collectioncharge",
      returnAddressType === "collect" ? 100 : 0
    );
    formDataPayload.append("vehicleID", carId || "");
    formDataPayload.append("pickuptype", pickupAddressType || "");
    formDataPayload.append("pickupaddress", pickupAddress || "");
    formDataPayload.append("returntype", returnAddressType || "");
    formDataPayload.append("returnaddress", returnAddress || "");
    formDataPayload.append("startDate", pickupDate || "");
    formDataPayload.append("startTime", pickupStartTime || "");
    formDataPayload.append("endDate", returnDate || "");
    formDataPayload.append("endTime", pickupEndTime || "");
    formDataPayload.append("vatlessrent", vatlessrent || "");
    formDataPayload.append("vat", vat || "");
    formDataPayload.append("rent", totalRent || "");
    formDataPayload.append("chauffeur_charge", chauffeurPrice );
        formDataPayload.append("chauffeur_type", chauffeurTripType);

    formDataPayload.append("holder_charge", phoneHolderPrice );
    formDataPayload.append("email", formData.email);
    formDataPayload.append("phone", formData.phoneNumber);
    formDataPayload.append("name", formData.name);
    formDataPayload.append("idnum", formData.emiratesIdNo || "");
    formDataPayload.append("idexpiry", formData.emiratesIdExpiryDate || "");
    formDataPayload.append("license", formData.drivingLicenseNo || "");
    formDataPayload.append("licenseexpiry", formData.licenseExpiryDate || "");
    formDataPayload.append("passport", formData.passportNo || "");
    formDataPayload.append("passportexpiry", formData.passportExpiryDate || "");
    formDataPayload.append("custissueplace", formData.countryOfIssue || "");

    formDataPayload.append("esign", formData.digitalSignature || "");
    
    formDataPayload.append("drivername", formData.additionalDriverName || "");
    formDataPayload.append(
      "driverlicense",
      formData.additionalDriverLicenseNo || ""
    );
    formDataPayload.append(
      "driverlicenseexp",
      formData.additionalDriverLicenseExpiryDate || ""
    );
    formDataPayload.append(
      "newdriver",
      formData.additionalDriver ? "true" : "false"
    );



    // Append files if they exist
    if (formData.emiratesIdFront)
      formDataPayload.append("idimgfront", formData.emiratesIdFront);
    if (formData.emiratesIdBack)
      formDataPayload.append("idimgback", formData.emiratesIdBack);
    if (formData.drivingLicenseFront)
      formDataPayload.append("licenseimgfront", formData.drivingLicenseFront);
    if (formData.drivingLicenseBack)
      formDataPayload.append("licenseimgback", formData.drivingLicenseBack);
    if (formData.passportFront)
      formDataPayload.append("passportimgfront", formData.passportFront);
    if (formData.passportBack)
      formDataPayload.append("passportimgback", formData.passportBack);
    for (let [key, value] of formDataPayload.entries()) {
      console.log(`${key}:`, value);
    }
    try {
      // const response = await fetch("https://www.appicfleet.com/appiccar-apis-ojis/save-new-booking.php", {
      const response = await fetch(
        "https://www.appicfleet.com/appiccar-apis-ojis/save-booking.php",
        {
          method: "POST",
          body: formDataPayload,
        }
      );

      if (!response.ok) throw new Error("Network response was not ok");

      const responseData = await response.json();

      if (responseData.issuccess) {
        setBookingID(responseData.data?.ID);
        alert("Booking submitted successfully!");
        setShowPaymentModal(true);
      } else {
        alert(responseData.message || "Failed to submit booking");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("There was an error submitting your booking");
    }
  };

  const handlePaymentOption = async (option) => {
    setPaymentOption(option);
    if (option === "payNow") {
      navigate("/payment", { state: { totalRent } });
    } else {
      try {
        const paymentFormData = new FormData();
        paymentFormData.append("ID", bookingID);
        paymentFormData.append("paid", "false");

        const response = await fetch(
          "https://www.appicfleet.com/appiccar-apis-ojis/change-payment-status.php",
          {
            method: "POST",
            body: paymentFormData,
          }
        );

        if (!response.ok) throw new Error("Network response was not ok");

        const responseData = await response.json();

        if (responseData.issuccess) {
          alert("Successfully submitted!");
          setShowPaymentModal(false);
          navigate("/");
        } else {
          alert("There was an issue processing your request");
        }
      } catch (error) {
        console.error("Error:", error);
        alert("There was an error processing your request");
      }
    }
  };

  return (
    <Container style={{ marginTop: "170px" }}>
      <h1 className="text-center my-5">Booking Form</h1>
      <Form onSubmit={handleSubmit} encType="multipart/form-data">
        {/* User Info Section */}
        <Card className="mb-4">
          <Card.Body>
            <h4>User Information</h4>
            <Row>
              <Col sm={12} md={6}>
                <Form.Group controlId="email">
                  <Form.Label>Email</Form.Label>
                  <Form.Control
                    type="email"
                    placeholder="Enter email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                  />
                </Form.Group>
              </Col>
              <Col sm={12} md={6}>
                <Form.Group controlId="name">
                  <Form.Label>Name</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="Enter name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                  />
                </Form.Group>
              </Col>
            </Row>
            <Row>
              <Col sm={12} md={6}>
                <Form.Group controlId="phoneNumber">
                  <Form.Label>Phone Number</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="Enter phone number"
                    name="phoneNumber"
                    value={formData.phoneNumber}
                    onChange={handleInputChange}
                    required
                  />
                </Form.Group>
              </Col>
            </Row>
          </Card.Body>
        </Card>

        <Form.Check
          type="checkbox"
          label=" Residence"
          name="residenceChecked"
          checked={formData.residenceChecked}
          onChange={handleInputChange}
          className="m-1"
        />

        {/* Conditional Fields */}
        {formData.residenceChecked ? (
          <Card className="mb-4">
            <Card.Body>
              <h4>Residence Information</h4>
              <Row className="mt-4">
                <Col sm={12} md={6}>
                  <Form.Group controlId="emiratesIdNo">
                    <Form.Label> ID Number</Form.Label>
                    <Form.Control
                      type="text"
                      placeholder="Enter ID No"
                      name="emiratesIdNo"
                      value={formData.emiratesIdNo}
                      onChange={handleInputChange}
                      required
                    />
                  </Form.Group>
                </Col>
                <Col sm={12} md={6}>
                  <Form.Group controlId="emiratesIdExpiryDate">
                    <Form.Label>ID Expiry Date</Form.Label>
                    <Form.Control
                      type="date"
                      name="emiratesIdExpiryDate"
                      value={formData.emiratesIdExpiryDate}
                      onChange={handleInputChange}
                      required
                    />
                  </Form.Group>
                </Col>
                <Col sm={12} md={6}>
                  <Form.Group controlId="drivingLicenseNo">
                    <Form.Label>Driving License Number</Form.Label>
                    <Form.Control
                      type="text"
                      placeholder="Enter Driving License Number"
                      name="drivingLicenseNo"
                      value={formData.drivingLicenseNo}
                      onChange={handleInputChange}
                      required
                    />
                  </Form.Group>
                </Col>
                <Col sm={12} md={6}>
                  <Form.Group controlId="licenseExpiryDate">
                    <Form.Label>License Expiry Date</Form.Label>
                    <Form.Control
                      type="date"
                      name="licenseExpiryDate"
                      value={formData.licenseExpiryDate}
                      onChange={handleInputChange}
                      required
                    />
                  </Form.Group>
                </Col>
              </Row>

              <h5 className="text-center my-4">Document Uploads</h5>
              <Row>
                <Col sm={12} md={6}>
                  <Form.Group controlId="emiratesIdFront">
                    <Form.Label> ID Front Side</Form.Label>
                    <Form.Control
                      type="file"
                      onChange={(e) => handleFileChange(e, "emiratesIdFront")}
                      required
                    />
                  </Form.Group>
                </Col>
                <Col sm={12} md={6}>
                  <Form.Group controlId="emiratesIdBack">
                    <Form.Label> ID Back Side</Form.Label>
                    <Form.Control
                      type="file"
                      onChange={(e) => handleFileChange(e, "emiratesIdBack")}
                      required
                    />
                  </Form.Group>
                </Col>
              </Row>
              <Row>
                <Col sm={12} md={6}>
                  <Form.Group controlId="drivingLicenseFront">
                    <Form.Label>Driving License Front Side</Form.Label>
                    <Form.Control
                      type="file"
                      onChange={(e) =>
                        handleFileChange(e, "drivingLicenseFront")
                      }
                    />
                  </Form.Group>
                </Col>
                <Col sm={12} md={6}>
                  <Form.Group controlId="drivingLicenseBack">
                    <Form.Label>Driving License Back Side</Form.Label>
                    <Form.Control
                      type="file"
                      onChange={(e) =>
                        handleFileChange(e, "drivingLicenseBack")
                      }
                    />
                  </Form.Group>
                </Col>
              </Row>
            </Card.Body>
          </Card>
        ) : (
          <Card className="mb-4">
            <Card.Body>
              <h4>Non-Residence Information</h4>
              <Row className="mt-4">
                <Col sm={12} md={6}>
                  <Form.Group controlId="drivingLicenseNo">
                    <Form.Label>Driving License Number</Form.Label>
                    <Form.Control
                      type="text"
                      placeholder="Enter Driving License Number"
                      name="drivingLicenseNo"
                      value={formData.drivingLicenseNo}
                      onChange={handleInputChange}
                      required
                    />
                  </Form.Group>
                </Col>
                <Col sm={12} md={6}>
                  <Form.Group controlId="licenseExpiryDate">
                    <Form.Label>License Expiry Date</Form.Label>
                    <Form.Control
                      type="date"
                      name="licenseExpiryDate"
                      value={formData.licenseExpiryDate}
                      onChange={handleInputChange}
                      required
                    />
                  </Form.Group>
                </Col>
                <Col sm={12} md={6}>
                  <Form.Group controlId="passportNo">
                    <Form.Label>Passport Number</Form.Label>
                    <Form.Control
                      type="text"
                      placeholder="Enter Passport Number"
                      name="passportNo"
                      value={formData.passportNo}
                      onChange={handleInputChange}
                      required
                    />
                  </Form.Group>
                </Col>
                <Col sm={12} md={6}>
                  <Form.Group controlId="passportExpiryDate">
                    <Form.Label>Passport Expiry Date</Form.Label>
                    <Form.Control
                      type="date"
                      name="passportExpiryDate"
                      value={formData.passportExpiryDate}
                      onChange={handleInputChange}
                      required
                    />
                  </Form.Group>
                </Col>


                   {/* ✅ New Country of Issue Field */}
      <Col sm={12} md={6}>
        <Form.Group controlId="countryOfIssue">
          <Form.Label>Country of Issue</Form.Label>
          <Form.Control
            type="text"
            placeholder="Enter Country of Issue"
            name="countryOfIssue"
            value={formData.countryOfIssue}
            onChange={handleInputChange}
            required
          />
        </Form.Group>
      </Col>
              </Row>

              <h5 className="text-center my-4">Document Uploads</h5>
              <Row>
                <Col sm={12} md={6}>
                  <Form.Group controlId="drivingLicenseFront">
                    <Form.Label>Driving License Front Side</Form.Label>
                    <Form.Control
                      type="file"
                      onChange={(e) =>
                        handleFileChange(e, "drivingLicenseFront")
                      }
                    />
                  </Form.Group>
                </Col>
                <Col sm={12} md={6}>
                  <Form.Group controlId="drivingLicenseBack">
                    <Form.Label>Driving License Back Side</Form.Label>
                    <Form.Control
                      type="file"
                      onChange={(e) =>
                        handleFileChange(e, "drivingLicenseBack")
                      }
                    />
                  </Form.Group>
                </Col>
                <Col sm={12} md={6}>
                  <Form.Group controlId="passportFront">
                    <Form.Label>Passport Front Side</Form.Label>
                    <Form.Control
                      type="file"
                      onChange={(e) => handleFileChange(e, "passportFront")}
                    />
                  </Form.Group>
                </Col>
                <Col sm={12} md={6}>
                  <Form.Group controlId="passportBack">
                    <Form.Label>Passport Back Side</Form.Label>
                    <Form.Control
                      type="file"
                      onChange={(e) => handleFileChange(e, "passportBack")}
                    />
                  </Form.Group>
                </Col>
              </Row>
            </Card.Body>
          </Card>
        )}

        {/* Signature Section */}
        <Card className="mb-4">
          <Card.Body>
            <Form.Group controlId="digitalSignature">
              <Form.Label>Digital Signature :</Form.Label>
              <Button
                onClick={handleOpenSignatureModal}
                style={{ backgroundColor: "white", color: "black" }}
              >
                {renderSignaturePreview()}
              </Button>
            </Form.Group>
          </Card.Body>
        </Card>

        {/* Additional Driver Section */}
        <Row className="mt-4">
          <Col sm={12}>
            <Form.Check
              type="checkbox"
              label="Add an Additional Driver"
              name="additionalDriver"
              checked={formData.additionalDriver}
              onChange={handleInputChange}
            />
          </Col>
        </Row>

        {formData.additionalDriver && (
          <>
            <Row>
              <Col sm={12} md={6}>
                <Form.Group controlId="additionalDriverName">
                  <Form.Label>Additional Driver Name</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="Enter Name"
                    name="additionalDriverName"
                    value={formData.additionalDriverName}
                    onChange={handleInputChange}
                    required
                  />
                </Form.Group>
              </Col>
              <Col sm={12} md={6}>
                <Form.Group controlId="additionalDriverLicenseNo">
                  <Form.Label>License Number</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="Enter License Number"
                    name="additionalDriverLicenseNo"
                    value={formData.additionalDriverLicenseNo}
                    onChange={handleInputChange}
                    required
                  />
                </Form.Group>
              </Col>
              <Col sm={12} md={6}>
                <Form.Group controlId="additionalDriverLicenseExpiryDate">
                  <Form.Label>License Expiry Date</Form.Label>
                  <Form.Control
                    type="date"
                    name="additionalDriverLicenseExpiryDate"
                    value={formData.additionalDriverLicenseExpiryDate}
                    onChange={handleInputChange}
                    required
                  />
                </Form.Group>
              </Col>
            </Row>
          </>
        )}

        <div className="d-flex justify-content-center align-items-center m-4">
          <Button
            type="submit"
            className=""
            style={{ backgroundColor: "#FFC10A" }}
          >
            Submit
          </Button>
        </div>
      </Form>

      {/* Signature Modal */}
      <Modal show={showModal} onHide={handleCloseSignatureModal}>
        <Modal.Header closeButton>
          <Modal.Title>Draw Your Digital Signature</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <SignatureCanvas
            ref={signatureRef}
            penColor="black"
            canvasProps={{
              width: 400,
              height: 200,
              className: "signature-canvas",
            }}
          />
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClearSignature}>
            Clear
          </Button>
          <Button variant="primary" onClick={handleSaveSignature}>
            Save Signature
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Payment Modal */}
      <Modal show={showPaymentModal} onHide={() => setShowPaymentModal(false)}>
        <Modal.Title className="p-2">Payment Method</Modal.Title>
        <Modal.Body>
          <p>Select a payment method:</p>
          {/* <Button
            variant="primary"
            onClick={() => handlePaymentOption("payNow")}
            style={{ marginRight: "10px" }}
          >
            Pay Now
          </Button> */}
          <Button
            variant="warning"
            onClick={() => handlePaymentOption("payLater")}
          >
            Pay Later
          </Button>
        </Modal.Body>
      </Modal>
    </Container>
  );
}

export default BookingCom;
