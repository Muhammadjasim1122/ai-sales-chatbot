import React from "react";
import { Link } from "react-router-dom";
import { Carousel } from "react-bootstrap";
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
import "./carBadgeForDiscount.css";
import "../assets/nodeposit.png";

export default function CarBadgeForDiscount({ car }) {
  if (!car) return null;

  return (
    <div className="car-card1 rounded-4 shadow-sm h-100 d-flex flex-column justify-content-between border hoveroncard">
      <Link
        to={`/car/${car.name.toLowerCase().replace(/\s+/g, "-")}-${car.id}`}
        className="text-decoration-none"
      >
        <Carousel indicators controls className="rounded overflow-hidden">
          {car.images.map((img, idx) => (
            <Carousel.Item key={idx}>
              <img
                src={img}
                alt={`${car.name}-${idx}`}
                className="d-block w-100"
                style={{ height: "200px", objectFit: "cover" }}
              />
            </Carousel.Item>
          ))}
        </Carousel>
      </Link>

      <div className="mt-3">
        <div className="d-flex align-items-center mb-2">
          {car.logo && (
            <img
              src={car.logo}
              alt="car-logo"
              style={{ height: "30px", width: "auto", marginRight: "10px" }}
            />
          )}
          <Link
            to={`/car/${car.name.toLowerCase().replace(/\s+/g, "-")}-${car.id}`}
            className="text-white text-decoration-none"
          >
            <h5 className="fw-bold m-0  car-name">{car.name}</h5>
          </Link>
        </div>

        <div className="d-flex justify-content-between small text-success mb-1">
          <span>
            <BsCheckCircleFill className="me-1" /> No hidden charges
          </span>
          <span className="text-warning ">
            OMR <span className="fw-bold">{car.price}</span>/Day
          </span>
        </div>

        {/* <div className="d-flex justify-content-between small text-success mb-1">
          <span>
            <BsCheckCircleFill className="me-1" /> No Deposit 
          </span>
          <span className="text-warning fw-bold">AED {car.price}</span>
        </div> */}

        {/* <div className="d-flex justify-content-between small mb-1 text-danger">
          <span>
            <BsSpeedometer2 className="me-1" /> {car.km} km for 1 day
          </span>
        </div> */}
        <div className="d-flex text-white justify-content-between small mb-2">
          <span>
            <BsTruck className="me-1" /> {car.delivery} in Muscat


          </span>
        </div>

        {/* <div className="d-flex flex-wrap gap-2 mb-2">
          <span
            className="d-flex align-items-center gap-1 border rounded px-2 py-1 text-dark"
            style={{ borderColor: "#ccc" }}
          >
            <GiCarDoor /> {car.doors}
          </span>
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
        </div> */}
      </div>

      <div className="d-flex gap-2 mt-2 ">
        <a
          href={`https://wa.me/${car.whatsapp}`}
          target="_blank"
          rel="noreferrer"
          className="w-50 badge-button1"
        >
          <BsWhatsapp className="me-1" /> WhatsApp
        </a>
        <a href={`tel:${car.phone}`} className=" w-50 badge-button2">
          <BsTelephoneFill className="me-1" /> Call Us
        </a>
      </div>
    </div>
  );
}
