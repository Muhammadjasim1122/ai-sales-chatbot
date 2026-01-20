import React from "react";
import { Row } from "react-bootstrap";
import CarBadge from "./CarBadge";
import "./carGridForAllCarsPage.css";

export default function CarGridForAllCarsPage({ cars = [] }) {
  return (
    <Row className="g-4 flex-wrap">
      {cars.map((car, index) => (
        <div key={index} className="custom-col">
          <CarBadge car={car} />
        </div>
      ))}
    </Row>
  );
}
