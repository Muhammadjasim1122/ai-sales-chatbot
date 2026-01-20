import React from "react";
import { Link, useLocation } from "react-router-dom";
import { FaHome } from "react-icons/fa";
import "./heroSection.css";

export default function HeroSection({ title, backgroundImage }) {
  const location = useLocation();
  const path = location.pathname.split("/").filter(Boolean);

  return (
    <div
      className="hero-section"
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      <div className="overlay"></div>
      <div className="container hero-content text-white">
        <div className="hero-flex d-flex flex-column flex-xl-row justify-content-between align-items-center align-items-xl-center">
          <h2 className="page-title text-black m-0 mb-2 mb-xl-0">{title}</h2>

          <div className="breadcrumb-container d-flex align-items-center flex-wrap">
            <Link to="/" className="breadcrumb-link d-flex align-items-center">
              <FaHome className="me-1" />
            </Link>
            {path.map((segment, index) => {
              const isLast = index === path.length - 1;

              let cleanedSegment = segment
                .replace(/-/g, " ")
                .replace(/%20/g, " ");

              if (isLast && segment.includes("-")) {
                const lastHyphenIndex = segment.lastIndexOf("-");
                cleanedSegment = segment
                  .substring(0, lastHyphenIndex)
                  .replace(/-/g, " ");
              }

              const display = cleanedSegment.replace(/\b\w/g, (c) =>
                c.toUpperCase()
              );

              return (
                <React.Fragment key={index}>
                  <span className="breadcrumb-separator">/</span>
                  <span className="breadcrumb-current">{display}</span>
                </React.Fragment>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
