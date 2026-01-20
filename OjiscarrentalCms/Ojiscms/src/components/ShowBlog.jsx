import React from "react";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import car1d from "../assets/f5.webp";
import image from "../assets/car.png";
import image2 from "../assets/f8.webp";
import image3 from "../assets/f9.webp";
import image4 from "../assets/f7.webp";
import image5 from "../assets/f5.webp";
import image7 from "../assets/f7.webp";
import image9 from "../assets/f9.webp";
import SideNav from "./Nav";
// import NavBar1 from "../components/Nav";
// import Footer1 from "../components/footer";
// import FaqsCom from "../components/FaqsCom";

function ShowBlog() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return (
    <>
      <div className="d-flex">
        <SideNav />
        <div style={{ backgroundColor: "#f7f7f7" }}>
          {/* <NavBar1 /> */}
          <div className="d-flex flex-column justify-content-center align-items-center">
            <img
              src={car1d}
              alt="Blog Detail"
              style={{
                width: "60%",

                maxHeight: "50vh",
                height: "auto",
                objectFit: "cover",
              }}
              className="img-fluid rounded"
            />
            {/* <h1 className="">Ferrari F80: The Next Evolution in Performance</h1> */}
          </div>
          <div className="text-center mt-4 ">
            <h1 className="fw-bold text-dark">
              Ferrari F80: The Next Evolution in Performance
            </h1>
          </div>
          <div className="mx-auto text-dark" style={{ maxWidth: "60%" }}>
            <div className="d-flex">
              <span
                className="bg-dark p-2 m-2  text-white"
                style={{ borderRadius: "15px" }}
              >
                5 month ago
              </span>
              <span
                className="bg-white p-2 m-2 text-dark "
                style={{ borderRadius: "15px" }}
              >
                published
              </span>
            </div>
            <p className="fs-5 mt-5">
              The Ferrari F80 pushes boundaries as the next generation of
              Ferrari’s high-performance models, blending innovative engineering
              with Formula 1 insights. Under its sleek, aggressive design, the
              F80 houses a twin-turbo 3.0-liter V6 engine paired with three
              electric motors, producing a combined 1,184 horsepower. This
              powerhouse hypercar can rocket from 0 to 62 mph in just 2.2
              seconds and boasts a top speed of 217 mph, promising
              heart-pounding performance with unparalleled control.
            </p>
            <img src={image} className="w-100" />
            <img src={image2} className="w-100" />
            <p className="fs-5 mt-5">
              Hybrid Powertrain and Engineering Excellence Designed for
              performance enthusiasts, the F80’s hybrid system enhances driving
              dynamics with all-wheel drive (AWD), thanks to two electric motors
              controlling the front wheels. A third motor assists the V6 engine,
              delivering instant torque for seamless power. The eight-speed
              dual-clutch transmission ensures smooth shifting under high load,
              while active aerodynamics and 48-volt adaptive suspension maintain
              stability, even at high speeds. This configuration makes the F80 a
              perfect marriage of performance and efficiency, setting a new
              standard for hybrid hypercars.
            </p>
            <img src={image3} className="w-100" />
            <p className="fs-5 mt-5">
              Interior: A Driver’s Delight Ferrari’s focus on driver engagement
              is reflected in the F80’s minimalist cabin. It features a bright
              red driver’s seat as the centerpiece, with a lightweight black
              passenger seat affixed to the carbon-fiber tub. Ferrari refers to
              the layout as a “1+” seating configuration, underscoring the
              driver-centric design. The compact, flat-sided steering wheel and
              limited digital distractions emphasize pure driving pleasure,
              echoing Ferrari's philosophy of putting performance first.
            </p>
            <img src={image4} className="w-100" />
            <img src={image5} className="w-100" />
            <p className="fs-5 mt-5">
              Limited Production, Ultimate Exclusivity The F80’s production run
              will be limited to just 799 units, ensuring it remains a rare
              collector’s item, akin to other Ferrari masterpieces like the SF90
              Stradale and Portofino. Each F80 will embody Ferrari’s heritage of
              speed and precision, making it a prized possession among
              enthusiasts.
            </p>
            <img src={image7} className="w-100" />
            <div className="bg-dark">
              <table
                className="table text-white bg-dark"
                style={{ backgroundColor: "black", color: "white" }}
              >
                <tbody>
                  <tr>
                    <th>Specification</th>
                    <th>Details</th>
                  </tr>
                  <tr>
                    <td>Engine</td>
                    <td>3.0L Twin-Turbo V6 + 3 Electric Motors</td>
                  </tr>
                  <tr>
                    <td>Horsepower</td>
                    <td>1,184 HP</td>
                  </tr>
                  <tr>
                    <td>Transmission</td>
                    <td>8-Speed Dual-Clutch Automatic</td>
                  </tr>
                  <tr>
                    <td>Drive System</td>
                    <td>All-Wheel Drive (AWD)</td>
                  </tr>
                  <tr>
                    <td>Acceleration (0-62 mph)</td>
                    <td>2.2 Seconds</td>
                  </tr>
                  <tr>
                    <td>Top Speed</td>
                    <td>217 mph</td>
                  </tr>
                  <tr>
                    <td>Suspension System</td>
                    <td>48-Volt Adaptive Suspension</td>
                  </tr>
                  <tr>
                    <td>Production Units</td>
                    <td>799</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <img src={image9} className="w-100" />
            <p className="fs-5 mt-5">
              A New Chapter in Ferrari's Legacy The Ferrari F80 represents the
              perfect fusion of tradition and innovation, following in the
              footsteps of legendary models like the 288 GTO and LaFerrari. Its
              hybrid powertrain not only elevates performance but also marks a
              step toward Ferrari’s sustainable future. With limited production,
              unmatched engineering, and a relentless focus on the driving
              experience, the F80 is set to become one of Ferrari’s most iconic
              creations—blending power, exclusivity, and precision into a
              hypercar unlike any other.
            </p>
          </div>
          {/* <FaqsCom /> */}
          {/* <Footer1 /> */}
        </div>
      </div>
    </>
  );
}

export default ShowBlog;
