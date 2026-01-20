import React, { useState, useEffect } from "react";
import { Card, Container, Row, Col } from "react-bootstrap";
import axios from "axios";
import API_BASE_URL from "../config";






function HomeCom() {
  const [vehicles, setVehicles] = useState([]);

  const fetchVehicle = async () => {
    
    try {
      const response = await axios.get(
        `${API_BASE_URL}/api/vehicle/getvehicles`
      );
      const vehicleData = response.data.data || [];
      setVehicles(response.data.total);
      console.log("✅ Vehicles Total Data:", response.data.total);
    } catch (error) {
      console.error("❌ Error fetching Vehicles:", error);
      setVehicles([]);
    }
  };
  
  useEffect(() => {
    fetchVehicle();
  }, []);


  const [brands, setBrands] = useState([]);

  const fetchBrands = async () => {
    try {
      const response = await axios.get(
        `${API_BASE_URL}/api/brands/getbrands`
      );
      setBrands(response.data.total);
    } catch (error) {
      console.error("❌ Error fetching brands:", error);
    }
  };
  useEffect(() => {
    fetchBrands();
  }, []);
  return (
    <Container
      fluid
      className="home-container p-4"
      style={{ backgroundColor: "#f7f7f7" }}
    >
      <Card className="shadow-sm mb-4">
        <Card.Body className="d-flex justify-content-between align-items-center">
          <h2 className="fw-bold mb-0">Fleet Dashboard</h2>
        </Card.Body>
      </Card>
      {/* Fleet Summary Cards */}
      <Row className="g-4">
        <Col md={3}>
          <Card className="shadow-sm border-0 card-custom">
            <Card.Body className="text-center">
              <h5 className="fw-bold text-secondary">Total Vehicles</h5>
              <p className="fs-3 fw-bold" style={{ color: "#e78f13" }}>
                {vehicles}
              </p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="shadow-sm border-0 card-custom">
            <Card.Body className="text-center">
              <h5 className="fw-bold text-secondary">Total Brands</h5>
              <p className="fs-3 fw-bold text-success">{brands}</p>
            </Card.Body>
          </Card>
        </Col>
        {/* <Col md={3}>
          <Card className="shadow-sm border-0 card-custom">
            <Card.Body className="text-center">
              <h5 className="fw-bold text-secondary">In Maintenance</h5>
              <p className="fs-3 fw-bold text-warning">10</p>
            </Card.Body>
          </Card>
        </Col> */}
        {/* <Col md={3}>
          <Card className="shadow-sm border-0 card-custom">
            <Card.Body className="text-center">
              <h5 className="fw-bold text-secondary">Inactive Vehicles</h5>
              <p className="fs-3 fw-bold text-danger">15</p>
            </Card.Body>
          </Card>
        </Col> */}
      </Row>

      {/* Additional Sections (Optional) */}
      <Row className="mt-4 g-4">
        <Col md={6}>
          <Card className="shadow-sm border-0 card-custom">
            <Card.Body>
              <h5 className="fw-bold text-secondary">Recent Activities</h5>
              <p className="text-muted">No recent activities.</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={6}>
          <Card className="shadow-sm border-0 card-custom">
            <Card.Body>
              <h5 className="fw-bold text-secondary">
                Vehicle Status Overview
              </h5>
              <p className="text-muted">No data available.</p>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Custom Styles */}
      <style>{`
        .home-container {
          min-height: 100vh;
        }
        .card-custom {
          transition: transform 0.2s;
          background-color: #fff;
        }
        .card-custom:hover {
          transform: translateY(-5px);
          box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
        }
      `}</style>
    </Container>
  );
}

export default HomeCom;
