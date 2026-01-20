import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import docs from "../assets/docd.webp";

// import "./DocumentsSection.css";

const tags = {
  "Top Searches": [
    "7-Seater Car Rentals Across Oman",
    "Luxury Car Rental Oman ",
    "Affordable Car Rental Oman",
    "Car Rental With Free Delivery Oman",
    "Weekly Car Rental In Oman",
    "Long Term Car Rental, Oman",
    "Car Rental In Oman Airport",
    "Business Car Rental In Oman",
    "Car Rental Oman Without Credit Card",
    "No Deposit Car Rental Company In Oman",
    "Date Car Rental Oman",
  ],
  "Hot Brand Picks": [
    "Lamborghini Rental In Oman",
    "Rolls Royce Rental In Oman",
    "Nissan Rental In Oman",
    "Ferrari Rental In Oman",
    "Mercedes Rental In Oman",
    "BMW Rental In Oman",
    "Rent Range Rover Oman",
    "McLaren Rental In Oman",
    "Lotus Car Rental Oman",
  ],
  "Car Rental With Top Offers": [
    "Luxury Cars With Best Offers In Oman",
    "Fastest Delivery Car Rental In Oman",
    "Sports And Supercars Rental Company In Oman",
    "Free Delivery & Pick-Up Car Rental Oman",
    "Weekly Car Rental Services In Oman",
    "Monthly Car Rental In Oman",
    "Best Car Rental Rates Oman",
  ],
};

const DocumentsSection = () => {
  const handleTagClick = () => {
    window.location.href = "/";
  };

  return (
    <div className="container my-5">
      {/* Title */}
      <h4 className="text-center fw-bold mb-2">
        {/* What Documents Do You Need to Rent a Car in Dubai

? – A Must-Read Guide */}
        Essential Paperwork for Renting a Car in Oman — A Full Guide
      </h4>
      <p className="text-center  mb-4">
        Ready to explore Oman by car? Whether you’re a local, a visitor, or a
        business traveler, renting a car in Oman has never been easier or more
        convenient — especially with Ojis Car Rental Oman’s no-deposit rental
        options, making the process simpler and hassle-free.
      </p>
      <p className="text-center">
        {/* But before you hit the road, make sure you’ve got the right documents in
        hand. Here’s a quick and easy checklist to ensure a smooth rental
        experience: */}
        Before you start your journey, ensure you have the necessary documents
        ready. Use this simple checklist to guarantee a hassle-free rental
        experience:
      </p>

      {/* Document Cards */}
      <div className="row g-4 justify-content-center mb-5">
        {/* UAE Residents */}
        <div className="col-md-5">
          <div className="border rounded shadow-sm p-4 h-100">
            {/* Heading always on top */}
            <h6
              className="fw-bold  p-2 w-100"
              style={{ backgroundColor: "#BF282A", color: "white" }}
            >
              Documents for Oman Residents:
            </h6>

            {/* Text + Image responsive wrapper */}
            <div className="d-flex flex-column flex-md-row align-items-start gap-3 mt-3">
              {/* Text */}
              <ul className="ps-3 mb-0 flex-grow-1">
                <li>Oman Driving License</li>
                <li>Omani National ID (or Oman Digital ID may be accepted)</li>
              </ul>

              {/* Image */}
              <img
                src={docs}
                alt="UAE Resident"
                className="img-fluid"
                style={{ maxWidth: "120px" }}
              />
            </div>
          </div>
        </div>

        {/* Tourists */}
        <div className="col-md-5">
          <div className="border rounded shadow-sm p-4 h-100">
            {/* Heading always on top */}
            <h6
              className="fw-bold  p-2 w-100"
              style={{ backgroundColor: "#BF282A", color: "white" }}
            >
              Documents for Tourists:
            </h6>

            {/* Text + Image responsive wrapper */}
            <div className="d-flex flex-column flex-md-row align-items-start gap-3 mt-3">
              {/* Text */}
              <ul className="ps-3 mb-0 flex-grow-1">
                <li>Passport</li>
                <li>Home Country Driving License</li>
                <li>International Driving Permit (IDP)</li>
              </ul>

              {/* Image */}
              <img
                src={docs}
                alt="Tourist"
                className="img-fluid"
                style={{ maxWidth: "120px" }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Tags Section */}
      {Object.entries(tags).map(([title, tagList]) => (
        <div className="mb-4" key={title}>
          <h6 className="fw-bold mb-3">{title}</h6>
          <div className="d-flex flex-wrap gap-2">
            {tagList.map((tag, idx) => (
              <button
                key={idx}
                className="btn btn-light border rounded-pill"
                onClick={handleTagClick}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default DocumentsSection;
