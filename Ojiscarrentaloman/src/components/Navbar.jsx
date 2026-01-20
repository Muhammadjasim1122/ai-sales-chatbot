import { Navbar, Nav, Container, Image } from "react-bootstrap";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import leftappiclogo from "../assets/ojislogoupdateremovebg.png";
import API_BASE_URL from "../config";
import img1 from "../assets/playstore.jpeg";
import img2 from "../assets/appstore.jpeg";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function NavBar() {
  const [showBrands, setShowBrands] = useState(false);
  const [showCategories, setShowCategories] = useState(false);
  const [brands, setBrands] = useState([]);
  const [categories, setCategories] = useState([]);
  const [isNavbarOpen, setIsNavbarOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    // Clear custom API IDs too
    localStorage.removeItem("userID");
    localStorage.removeItem("authID");

    logout(); // Firebase sign out
    alert("Logged out successfully");
    navigate("/login");
  };

  useEffect(() => {
    // Fetch vehicles and extract unique brands and categories
    fetch(
      `https://www.appicfleet.com/appiccar-apis-ojis/get-available-vehicles.php?adminID=119`
    )
      .then((res) => res.json())
      .then((data) => {
        if (data.issuccess && Array.isArray(data.data)) {
          // Extract unique makes with logos
          const uniqueMakesMap = new Map();

          data.data.forEach((vehicle) => {
            if (vehicle.make) {
              const existingBrand = uniqueMakesMap.get(vehicle.make);

              if (!existingBrand) {
                // First time seeing this brand - store it
                uniqueMakesMap.set(vehicle.make, {
                  title: vehicle.make,
                  image: vehicle.logo || null
                });
              } else if (!existingBrand.image && vehicle.logo) {
                // Existing brand has no logo, but this vehicle has one - update it
                uniqueMakesMap.set(vehicle.make, {
                  title: vehicle.make,
                  image: vehicle.logo
                });
              }
              // If existing brand already has a logo, don't replace it
            }
          });

          // Convert map to array and add default icon for brands without logos
          const brandsData = Array.from(uniqueMakesMap.values()).map(brand => ({
            ...brand,
            image: brand.image || ""
          }));
          setBrands(brandsData);

          // Extract unique types (categories)
          const uniqueTypes = [
            ...new Set(
              data.data.map((vehicle) => vehicle.type).filter(Boolean)
            ),
          ];
          const categoriesData = uniqueTypes.map((type) => ({
            title: type,
          }));
          setCategories(categoriesData);
        }
      })
      .catch((err) => {
        console.error("Error fetching vehicles:", err);
      });
  }, []);

  console.log("Brands Data:", brands);

  return (
    <>
      <Navbar
        expand="xl"
        bg="dark"
        variant="dark"
        fixed="top"
        style={{ borderBottom: "3px solid #BF282A" }}
      >
        <Container>
          <Navbar.Brand as={Link} to="/" className="d-flex align-items-center ">
            <img
              src={leftappiclogo}
              alt="Ojis Car Rental Oman Logo"
              className="img-fluid"
              style={{ width: "120px", height: "60px" }}
            />
          </Navbar.Brand>
          <Navbar.Toggle
            aria-controls="main-navbar"
            onClick={() => setIsNavbarOpen(!isNavbarOpen)}
          />
          <Navbar.Collapse id="main-navbar" in={isNavbarOpen}>
            {/* Close button for mobile */}
            {isNavbarOpen && (
              <button
                className="mobile-close-btn d-xl-none"
                onClick={() => setIsNavbarOpen(false)}
                aria-label="Close menu"
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </button>
            )}
            <Nav className="ms-auto">
              <Nav.Link as={Link} to="/" onClick={() => setIsNavbarOpen(false)}>
                Home
              </Nav.Link>
              <Nav.Link
                as={Link}
                to="/cars"
                onClick={() => setIsNavbarOpen(false)}
              >
                All Cars
              </Nav.Link>

              {/* All Brands Dropdown with Images */}
              <div
                className="nav-item dropdown position-relative brands-dropdown"
                onMouseEnter={() =>
                  window.innerWidth > 992 && setShowBrands(true)
                }
                onMouseLeave={() =>
                  window.innerWidth > 992 && setShowBrands(false)
                }
              >
                <Nav.Link
                  as="span"
                  className="dropdown-toggle px-1"
                  onClick={() => setShowBrands(!showBrands)}
                  style={{ cursor: "pointer" }}
                >
                  All Brands
                </Nav.Link>
                <div
                  className={`dropdown-menu brands-dropdown-menu ${showBrands ? "show" : ""
                    }`}
                  style={{
                    padding: 0,
                    border: "none",
                    boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
                  }}
                >
                  <div className="d-flex flex-wrap p-3 bg-white brands-container">
                    {brands.length > 0 ? (
                      brands.map((brand, index) => (
                        <Link
                          key={index}
                          to={`/brand/${brand.title.toLowerCase()}`}
                          className="text-decoration-none text-dark p-3 text-center brand-item"
                          onClick={() => {
                            setShowBrands(false);
                            setIsNavbarOpen(false);
                          }}
                        >
                          <div className="d-flex flex-column align-items-center">
                            <Image
                              src={brand.image}
                              alt={brand.title}
                              className="mb-2 brand-image"
                              style={{
                                width: "60px",
                                height: "60px",
                                objectFit: "contain",
                              }}
                            />
                            <span className="brand-name">{brand.title}</span>
                          </div>
                        </Link>
                      ))
                    ) : (
                      <div className="p-3 text-center w-100">
                        Loading brands...
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Categories Dropdown */}
              <div
                className="nav-item dropdown"
                onMouseEnter={() =>
                  window.innerWidth > 992 && setShowCategories(true)
                }
                onMouseLeave={() =>
                  window.innerWidth > 992 && setShowCategories(false)
                }
              >
                <Nav.Link
                  as="span"
                  className="dropdown-toggle px-1"
                  onClick={() => setShowCategories(!showCategories)}
                  style={{ cursor: "pointer" }}
                >
                  Categories
                </Nav.Link>
                <div
                  className={`dropdown-menu ${showCategories ? "show" : ""}`}
                  style={{
                    padding: 0,
                    border: "none",
                    boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
                  }}
                >
                  <div className="categories-dropdown-wrapper position-relative">
                    <div className="p-3 category-list bg-white">
                      {categories.length > 0 ? (
                        categories.map((cat, index) => (
                          <Link
                            key={index}
                            to={`/category/${cat.title.toLowerCase()}`}
                            className="text-decoration-none text-dark d-flex align-items-center px-3 py-2 category-item"
                            onClick={() => {
                              setShowCategories(false);
                              setIsNavbarOpen(false);
                            }}
                            style={{ gap: "10px" }}
                          >
                            <span>{cat.title}</span>
                          </Link>
                        ))
                      ) : (
                        <div className="p-3 text-center">
                          Loading categories...
                        </div>
                      )}
                    </div>
                    <div className="category-highlight"></div>
                  </div>
                </div>
              </div>

              <Nav.Link
                as={Link}
                to="/about-us"
                onClick={() => setIsNavbarOpen(false)}
              >
                About Us
              </Nav.Link>
              <Nav.Link
                as={Link}
                to="/blog"
                onClick={() => setIsNavbarOpen(false)}
              >
                Blog
              </Nav.Link>
              <Nav.Link
                as={Link}
                to="/contact-us"
                onClick={() => setIsNavbarOpen(false)}
              >
                Contact Us
              </Nav.Link>

              {user ? (
                <Nav.Link
                  as={Link}
                  to="/"
                  onClick={() => {
                    handleLogout();
                    setIsNavbarOpen(false);
                  }}
                >
                  Logout
                </Nav.Link>
              ) : (
                <Nav.Link
                  as={Link}
                  to="/login"
                  onClick={() => setIsNavbarOpen(false)}
                >
                  Login
                </Nav.Link>
              )}
              {/* {user ? (
                <Nav.Link
                  as={Link}
                  to="/bookingdetail"
                  
                >
                  My Bookings
                </Nav.Link>
              ) :''} */}
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <div style={{ paddingTop: "60px" }}></div>

      {/* Custom CSS */}
      <style>{`
        .navbar-dark .navbar-nav .nav-link {
          color: rgba(255, 255, 255, 0.9);
          padding: 0.5rem 1rem;
        }
        .navbar-dark .navbar-nav .nav-link:hover {
          color: #BF282A;
        }

        /* Brands Dropdown Styles */
        .brands-container {
          width: 100%;
        }
        .brand-item {
          transition: all 0.3s ease;
        }
        .brand-image {
          width: 80px;
          height: 50px;
          object-fit: contain;
        }
        .brand-name {
          font-size: 0.9rem;
          font-weight: 500;
        }

        /* Categories Dropdown Styles */
        .category-item {
          transition: all 0.3s ease;
          min-width: 180px;
        }

        /* Hover Effects */
        .brand-item:hover,
        .category-item:hover {
          color: #BF282A !important;
          background-color: rgba(0, 0, 0, 0.05);
        }

        /* Desktop - Center the brands dropdown */
        @media (min-width: 993px) {
          .brands-dropdown .brands-dropdown-menu {
            left: 60%;
            transform: translateX(-60%);
            min-width: 600px;
          }

          .brands-container {
            width: 100%;
            justify-content: center;
          }

          .brand-item {
            width: 20%; /* 5 items per row on desktop */
            max-width: 120px;
          }
        }

        /* Medium screens - 4 brands per row (993px to 1199px) */
        @media (min-width: 993px) and (max-width: 1199px) {
          .brands-dropdown .brands-dropdown-menu {
            min-width: 500px;
          }

          .brand-item {
            width: 25%; /* 4 items per row */
            padding: 0.75rem;
          }

          .brand-image {
            width: 60px;
            height: 40px;
          }

          .brand-name {
            font-size: 0.8rem;
          }

          /* Adjust navbar brand text for medium screens */
          .navbar-brand small {
            font-size: 0.7rem !important;
          }

          /* Slightly reduce nav link padding */
          .navbar-dark .navbar-nav .nav-link {
            padding: 0.5rem 0.75rem;
          }
        }

        /* Large screens - 5 brands per row (1200px and above) */
        @media (min-width: 1200px) {
          .brands-dropdown .brands-dropdown-menu {
            min-width: 700px;
          }

          .brand-item {
            width: 20%; /* 5 items per row */
          }
        }

        /* Mobile collapsed navbar styles - Full screen */
        @media (max-width: 1199px) {
          .navbar-collapse {
            position: fixed !important;
            top: 0 !important;
            left: 0 !important;
            width: 100vw !important;
            height: 100vh !important;
            background-color: #ffffff !important;
            margin: 0 !important;
            border-radius: 0 !important;
            padding: 80px 30px 30px 30px !important;
            z-index: 9999 !important;
            overflow-y: auto !important;
            box-shadow: none !important;
          }

          .navbar-collapse.show {
            display: block !important;
          }

          .brands-dropdown .brands-dropdown-menu {
            position: static !important;
            transform: none !important;
            width: 100% !important;
            box-shadow: none !important;
            border: none !important;
            margin-top: 0;
            background-color: transparent !important;
          }

          .brands-container {
            max-width: 100%;
            max-height: none;
            overflow-y: visible;
            background-color: transparent !important;
          }

          .brand-item {
            width: 50%; /* 2 items per row on mobile */
          }

          /* Mobile styles for navigation links */
          .navbar-nav {
            width: 100%;
          }

          .navbar-nav .nav-link {
            color: #333333 !important;
            padding: 18px 0 !important;
            border-bottom: 1px solid #e0e0e0 !important;
            margin: 0 !important;
            font-weight: 500;
            font-size: 1.1rem;
          }

          .navbar-nav .nav-link:last-child {
            border-bottom: none !important;
          }

          .navbar-nav .nav-link:hover {
            color: #BF282A !important;
            background-color: rgba(255, 215, 0, 0.1);
            padding-left: 10px !important;
            transition: all 0.3s ease;
          }

          /* Dropdown toggle styling for mobile */
          .dropdown-toggle {
            display: flex;
            justify-content: space-between;
            align-items: center;
            color: #333333 !important;
            width: 100%;
          }

          .dropdown-toggle::after {
            margin-left: auto;
            border-top: 0.4em solid #333333;
            border-right: 0.3em solid transparent;
            border-left: 0.3em solid transparent;
          }

          /* Style dropdown items in mobile */
          .nav-item.dropdown .dropdown-menu {
            background-color: transparent !important;
            border: none !important;
            box-shadow: none !important;
            padding: 0 !important;
            margin-top: 0 !important;
          }

          /* Close button styling */
          .mobile-close-btn {
            position: absolute;
            top: 20px;
            right: 20px;
            background: none;
            border: none;
            color: #333333;
            padding: 8px;
            cursor: pointer;
            border-radius: 50%;
            width: 40px;
            height: 40px;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: all 0.3s ease;
            z-index: 10001;
          }

          .mobile-close-btn:hover {
            background-color: rgba(0, 0, 0, 0.1);
            color: #BF282A;
          }

          .mobile-close-btn:focus {
            outline: none;
            box-shadow: 0 0 0 2px rgba(255, 215, 0, 0.5);
          }
        }

        /* Mobile Landscape - 2 items per row */
        @media (max-width: 768px) {
          .brand-item {
            width: 50%;
          }
          .brands-container {
            max-height: 300px;
          }
        }

        /* Mobile Portrait - 2 items per row */
        @media (max-width: 576px) {
          .brand-item {
            width: 50% !important; /* Keep 2 items per row even on small screens */
            padding: 15px !important;
          }
          .brands-container {
            max-height: none !important;
          }
          .brand-image {
            width: 60px !important;
            height: 35px !important;
          }
          .brand-name {
            font-size: 0.8rem !important;
          }

          /* Full screen mobile menu adjustments */
          .navbar-collapse {
            padding: 80px 20px 30px 20px !important;
          }

          .navbar-nav .nav-link {
            font-size: 1rem !important;
            padding: 16px 0 !important;
          }

          .category-item {
            font-size: 1rem !important;
            padding: 16px 0 !important;
          }
        }

        /* Categories dropdown styling */
        .categories-dropdown-wrapper {
          position: relative;
          overflow: hidden;
          border-radius: 16px;
        }

        .category-list {
          position: relative;
          z-index: 1;
        }

        .category-highlight {
          position: absolute;
          top: 0;
          right: 0;
          width: 80px;
          height: 100%;
          background-color: #ffb800;
          border-top-right-radius: 16px;
          border-bottom-right-radius: 16px;
          z-index: 0;
        }

        .category-item {
          border-bottom: 1px solid black;
          font-weight: 600;
          position: relative;
          z-index: 2;
          background-color: transparent;
        }

        .category-item:last-child {
          border-bottom: none;
        }

        .category-item:hover {
          color: #ffb800 !important;
          background-color: rgba(0, 0, 0, 0.05);
        }

        /* Mobile categories dropdown - Full screen */
        @media (max-width: 1199px) {
          .categories-dropdown-wrapper {
            border-radius: 0;
            background-color: transparent !important;
          }

          .category-highlight {
            display: none; /* Hide the #BF282A background on mobile */
          }

          .category-list {
            background-color: transparent !important;
            padding: 0 !important;
          }

          .category-item {
            border-bottom: 1px solid #e0e0e0 !important;
            color: #333333 !important;
            background-color: transparent !important;
            padding: 18px 0 !important;
            margin: 0 !important;
            font-weight: 500;
            font-size: 1.1rem;
          }

          .category-item:last-child {
            border-bottom: none !important;
          }

          .category-item:hover {
            color: #BF282A !important;
            background-color: rgba(255, 215, 0, 0.1);
            padding-left: 10px !important;
            transition: all 0.3s ease;
          }

          /* Brand items in mobile dropdown */
          .brand-item {
            color: #333333 !important;
            width: 50% !important; /* 2 items per row */
            padding: 15px !important;
          }

          .brand-item:hover {
            color: #BF282A !important;
            transform: scale(1.05);
            transition: all 0.3s ease;
          }

          .brand-name {
            color: #333333 !important;
            font-size: 0.9rem;
          }

          .brand-image {
            width: 70px !important;
            height: 45px !important;
          }
        }

@media (max-width: 407px) {
  .smallscreefont {
    font-size: 15px;
  }
}

@media (min-width: 407px) {
  .smallscreefont {
    font-weight: 700;
  }
}

@media (max-width: 342px) {
  .smallscreefont {
    font-size: 12px;
  }
}

@media (min-width: 342px) {
  .smallscreefont {
    font-weight: 600;
  }
}

             }
      `}</style>
    </>
  );
}
