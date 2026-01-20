import React from "react";
import SideNav from "./Nav";
import { Card, Button } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import Car from "../assets/f5.webp";
import Car1 from "../assets/f7.webp";
import Car2 from "../assets/f8.webp";
import Car3 from "../assets/f9.webp";
import { Row, Col } from "react-bootstrap";
import {
  FaCar,
  FaApple,
  FaMusic,
  FaParking,
  FaCamera,
  FaSun,
  FaWindowMaximize,
  FaCogs,
} from "react-icons/fa";

function VehicleDetail() {
  const features = [
    { label: "Tinted Windows", icon: <FaWindowMaximize /> },
    { label: "Convertible", icon: <FaCar /> },
    { label: "Apple Carplay", icon: <FaApple /> },
    { label: "Cruise Control: Yes", icon: <FaCogs /> },
    { label: "Premium Audio", icon: <FaMusic /> },
    { label: "Parking Assist", icon: <FaParking /> },
    { label: "Parking Sensors", icon: <FaParking /> },
    { label: "Sunroof / Moonroof", icon: <FaSun /> },
    { label: "Reverse Camera", icon: <FaCamera /> },
    { label: "Paddle Shift (Tiptronic)", icon: <FaCogs /> },
  ];
  const images = [
    { src: Car , alt:"Car1"},
    { src: Car1 , alt:"Car2"},
    { src: Car2 , alt:"Car3"},
    { src: Car3 , alt:"Car4"},
  ];
  return (
    <div className="d-flex">
      <SideNav />
      <div className="container-fluid p-4">
        <div className="row">
          {/* Vehicle Image and Details */}
          <div className="col-md-4 text-center">
            <Card className="p-3 shadow-sm">
              <img
                src={Car}
                alt="Vehicle"
                className="rounded-circle mx-auto d-block img-fluid"
                style={{ width: "150px", height: "150px" }}
              />
              <h4 className="mt-3">Kia Lancer 2024</h4>
              <p className="text-muted">VR232</p>
            </Card>
            <div className="mt-3 p-2 text-white text-center mybgcolor fw-bold">
              Pricing - AED
            </div>
            <div className="row text-center">
              {[
                { label: "Hourly", price: "10" },
                { label: "Daily", price: "70" },
                { label: "Weekly", price: "500" },
                { label: "Monthly", price: "1800" },
              ].map((item, index) => (
                <div key={index} className="col-3">
                  <p className="fw-bold">{item.label}</p>
                  <p>{item.price}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Vehicle Summary */}
          <div className="col-md-8">
            <Card className="p-3 shadow-sm">
              <h5 className="fw-bold mb-4 text-decoration-underline">Features</h5>
              <Row className="g-3">
                {features.map((feature, index) => (
                  <Col key={index} xs={6} md={4} lg={3}>
                    <Card className="text-center p-3 shadow-sm h-100">
                      <div
                        className=" "
                        style={{ fontSize: "24px", color: "#e78f13" }}
                      >
                        {feature.icon}
                      </div>
                      <p className="mt-2 mb-0 fw-bold">{feature.label}</p>
                    </Card>
                  </Col>
                ))}
              </Row>
            </Card>
          </div>
        </div>

        {/* Vehicle Details */}
        <hr />
        
        <div className="row">
          <div className="col-md-6">
          <h5 className="text-decoration-underline fw-bold mb-4">Vehicle Details</h5>
            <p>
              <strong> Make:</strong> HONDA
            </p>

            <p>
              <strong> Color:</strong> Gold
            </p>
            <p>
              <strong>Fuel Type:</strong> Petrol
            </p>
            <p>
              <strong>Luggage Capacity (Bags):</strong> 3
            </p>
            <p>
              <strong>Engine:</strong> 1.6
            </p>
            <p>
              <strong>Door:</strong> 4
            </p>
            <p>
              <strong>Seats:</strong> 5
            </p>
            <p>
              <strong>Cylinder:</strong> 5
            </p>
            <p>
              <strong>Mileage:</strong> 40 km/L
            </p>
            <p>
              <strong>Class:</strong> Standard SUV
            </p>
            <p>
              <strong>Model:</strong> TOYOTA
            </p>
            <p>
              <strong>Year:</strong> 2020
            </p>
          </div>
          <div className="col-md-6">
          <h5 className="text-decoration-underline fw-bold mb-4">Vehicle Images</h5>
            <div className="row">
              {images.map(
                (src, index) => (
                  <div key={index} className="col-6 mb-3">
                    <Card className="p-2 shadow-sm">
                      <img
                        src={src.src}
                        alt={src.alt}
                        className="img-fluid rounded"
                        style={{ height: "120px", objectFit: "cover" }}
                      />
                    </Card>
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default VehicleDetail;
