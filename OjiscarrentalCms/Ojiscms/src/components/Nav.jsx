import { useState } from "react";
import { Container, Nav, Navbar } from "react-bootstrap";
import { useNavigate, Link } from "react-router-dom";

import {
  FaHome,
  FaUser,
  FaCar,
  FaBars,
  FaCreditCard,
  FaEnvelope,
  FaBlog,
  FaFlag,
  FaList,
  FaQuestionCircle,
  FaSignOutAlt,
  FaTrademark,
    FaFileContract, 
} from "react-icons/fa";
import "bootstrap/dist/css/bootstrap.min.css";

export default function SideNav() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    // Remove session data
    sessionStorage.removeItem("userId");
    sessionStorage.removeItem("email");

    navigate("/");

    setTimeout(() => {
      alert("Logged out successfully!");
      window.location.reload();
    }, 100);
  };

  return (
    <div className="d-flex">
      <div
        className={`sidebar text-white  ${isCollapsed ? "collapsed" : ""}`}
        style={{ backgroundColor: "#e78f13" }}
      >
        <div className="toggle-btn text-end me-1 mt-1">
          <FaBars
            size={24}
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="cursor-pointer"
          />
        </div>
        <Nav className="flex-column mt-4">
          <Nav.Item className="nav-item">
            <Nav.Link
              as={Link}
              to="/home"
              className="text-white d-flex align-items-center "
            >
              <FaHome className="me-3 nav-hover" size={24} />{" "}
              {!isCollapsed && <span className="fs-5 nav-hover">Home </span>}
            </Nav.Link>
          </Nav.Item>
          <Nav.Item className="nav-item">
            <Nav.Link
              as={Link}
              to="/vehicles"
              className="text-white d-flex align-items-center"
            >
              <FaCar className="me-3 nav-hover" size={24} />{" "}
              {!isCollapsed && (
                <span className="fs-5 nav-hover"> Vehicles </span>
              )}
            </Nav.Link>
          </Nav.Item>
          <Nav.Item className="nav-item">
            <Nav.Link
              as={Link}
              to="/categories"
              className="text-white d-flex align-items-center"
            >
              <FaList className="me-3 nav-hover" size={24} />{" "}
              {!isCollapsed && (
                <span className="fs-5 nav-hover"> Categories </span>
              )}
            </Nav.Link>
          </Nav.Item>
          <Nav.Item className="nav-item">
            <Nav.Link
              as={Link}
              to="/brands"
              className="text-white d-flex align-items-center"
            >
              <FaTrademark className="me-3 nav-hover" size={24} />{" "}
              {!isCollapsed && <span className="fs-5 nav-hover"> Brands </span>}
            </Nav.Link>
          </Nav.Item>

          <Nav.Item className="nav-item">
            <Nav.Link
              as={Link}
              to="/blogs"
              className="text-white d-flex align-items-center"
            >
              <FaBlog className="me-3 nav-hover" size={24} />{" "}
              {!isCollapsed && <span className="fs-5 nav-hover"> Blog </span>}
            </Nav.Link>
          </Nav.Item>
          <Nav.Item className="nav-item">
            <Nav.Link
              as={Link}
              to="/contact-us"
              className="text-white d-flex align-items-center"
            >
              <FaEnvelope className="me-3 nav-hover" size={24} />{" "}
              {!isCollapsed && (
                <span className="fs-5 nav-hover"> Contact Us </span>
              )}
            </Nav.Link>
          </Nav.Item>

            {/* <Nav.Item className="nav-item">
  <Nav.Link
    as={Link}
    to="/terms"
    className="text-white d-flex align-items-center"
  >
    <FaFileContract className="me-3 nav-hover" size={24} />{" "}
    {!isCollapsed && (
      <span className="fs-5 nav-hover"> Terms and Conditions </span>
    )}
  </Nav.Link>
</Nav.Item> */}
          {/* <Nav.Item className="nav-item">
            <Nav.Link
              as={Link}
              to="/banners"
              className="text-white d-flex align-items-center"
            >
              <FaFlag className="me-3 nav-hover" size={24} />{" "}
              {!isCollapsed && (
                <span className="fs-5 nav-hover"> Banners </span>
              )}
            </Nav.Link>
          </Nav.Item> */}
          <Nav.Item className="nav-item">
            <Nav.Link
              as={Link}
              to="/faqs"
              className="text-white d-flex align-items-center"
            >
              <FaQuestionCircle className="me-3 nav-hover" size={24} />{" "}
              {!isCollapsed && <span className="fs-5 nav-hover"> Faqs </span>}
            </Nav.Link>
          </Nav.Item>
          <Nav.Item className="nav-item">
            <Nav.Item>
              <Nav.Link
                as={Link}
                to="#"
                className="text-white d-flex align-items-center"
                onClick={handleLogout}
              >
                <FaSignOutAlt className="me-3 nav-hover" size={24} />
                {!isCollapsed && (
                  <span className="fs-5 nav-hover"> Logout </span>
                )}
              </Nav.Link>
            </Nav.Item>
          </Nav.Item>
          {/* <Nav.Item className="nav-item">
            <Nav.Link
              to="/payment"
              className="text-white d-flex align-items-center"
            >
              <FaCreditCard className="me-3 nav-hover" size={24} />{" "}
              {!isCollapsed && (
                <span className="fs-5 nav-hover"> Payment </span>
              )}
            </Nav.Link>
          </Nav.Item> */}
          {/* <Nav.Item className="nav-item">
            <Nav.Link to="#" className="text-white d-flex align-items-center">
              <FaUser className="me-3 nav-hover" size={24} /> {!isCollapsed && <span className="fs-5 nav-hover"> Profile </span>}
            </Nav.Link>
          </Nav.Item> */}
        </Nav>
      </div>
      {/* <Container fluid className="p-3">
        <Navbar bg="light" expand="lg">
          <Navbar.Brand to="#">CMH</Navbar.Brand>
        </Navbar>
        <h2>Dashboard</h2>
      </Container> */}
      <style>{`
        .sidebar {
          width: 250px;
          height: 100vh;
          transition: width 0.3s;
        }
        .sidebar.collapsed {
          width: 60px;
        }
        .toggle-btn {
          text-align: right;
        }
        .cursor-pointer {
          cursor: pointer;
        }
        .nav-hover:hover {
        font-size: 30px;
          text-decoration:underline;
        }
      `}</style>
    </div>
  );
}
