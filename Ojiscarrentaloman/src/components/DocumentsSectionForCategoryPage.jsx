import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import docs from "../assets/docd.webp";
import { BsDashLg } from "react-icons/bs";

const DocumentsSectionForCategoryPage = () => {
  return (
    <div className="container my-5">
      <h4 className="text-center fw-bold mb-2">
        What Documents Are Required to Rent a Car in Oman ? – A Must-Read Guide
        <BsDashLg style={{ fontSize: "40px" }} />
      </h4>
      <p className="text-center mb-4">
        Planning to explore the breathtaking roads of Oman? Whether you're a
        local resident or an international visitor, renting a car in Oman
        without a deposit has never been easier—especially with Ojis Car Rental
        Oman. Discover the beauty of Oman’s majestic mountains, golden deserts,
        and coastal drives at your own pace. Before you set off, make sure you
        have the necessary documents ready to enjoy a smooth and hassle-free car
        rental experience. Here’s a quick checklist to help you prepare.
      </p>

      <div className="row g-4 justify-content-center align-items-stretch">
        {/* UAE Residents Box */}
        <div className="col-md-5 col-xl-4 order-1">
          <div className="border rounded shadow-sm p-4 h-100">
            <h6
              className="fw-bold p-2 w-100"
              style={{ backgroundColor: "#BF282A", color: "white" }}
            >
              Documents for UAE Residents:
            </h6>
            <div className="d-flex flex-column flex-md-row align-items-start gap-3 mt-3">
              <ul className="ps-3 mb-0 flex-grow-1">
                <li>Oman Driving License</li>
                <li>Omani National ID (or Oman Digital ID may be accepted)</li>
              </ul>
              <img
                src={docs}
                alt="Oman Resident"
                className="img-fluid"
                style={{ maxWidth: "120px" }}
              />
            </div>
          </div>
        </div>

        {/* TEXT BOX - Appears in middle on XL, below on smaller */}
        <div className="col-12 col-xl-4 order-3 order-xl-2 d-flex align-items-center">
          <p className="text-center text-xl-start m-0">
           Please note that visitors from certain countries,
            including the UK, USA, Canada, and other GCC nations, may be
            permitted to rent and drive cars in Oman without needing an
            international driving license or permit.
          </p>
        </div>

        {/* Tourists Box */}
        <div className="col-md-5 col-xl-4 order-2 order-xl-3">
          <div className="border rounded shadow-sm p-4 h-100">
            <h6 className="fw-bold  p-2 w-100"  style={{ backgroundColor: "#BF282A", color: "white" }}>
              Documents for Tourists:
            </h6>
            <div className="d-flex flex-column flex-md-row align-items-start gap-3 mt-3">
              <ul className="ps-3 mb-0 flex-grow-1">
                <li>Passport</li>
                <li>Home Country Driving License</li>
                <li>International Driving Permit (IDP)</li>
              </ul>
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
    </div>
  );
};

export default DocumentsSectionForCategoryPage;
