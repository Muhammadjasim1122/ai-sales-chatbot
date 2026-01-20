import React, { useState } from "react";
import { useNavigate ,Link} from "react-router-dom";
import { useSpring, animated } from "react-spring";
// import 'bootstrap-icons/font/bootstrap-icons.css';
import { FaLock, FaEnvelope } from "react-icons/fa";
import API_BASE_URL from "../config";
import axios from "axios";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const userId = sessionStorage.getItem("userId");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        `${API_BASE_URL}/api/users/adminlogin`,
        { email, password },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      if (response.data.user) {
        sessionStorage.setItem("userId", response.data.user.id);
        sessionStorage.setItem("email", response.data.user.email);
        alert("Login successful!");
        navigate("/home");
        window.location.reload();
      } else {
        alert("Invalid email or password");
      }
    } catch (error) {
      const errorMessage = error.response
        ? error.response.data.message
        : error.message;
      alert("Login failed: " + errorMessage);
    }
  };

  // Animation for the main card
  const cardAnimation = useSpring({
    from: { opacity: 0, transform: "translate3d(0, 40px, 0)" },
    to: { opacity: 1, transform: "translate3d(0, 0, 0)" },
    config: { tension: 280, friction: 20 },
  });

  // Animation for the logo
  const logoAnimation = useSpring({
    from: { opacity: 0, transform: "scale(0.8)" },
    to: { opacity: 1, transform: "scale(1)" },
    delay: 300,
    config: { tension: 200, friction: 12 },
  });

  //   const handleSubmit = (e) => {
  //     e.preventDefault();
  //     setIsLoading(true);

  //     // Simulate API call
  //     setTimeout(() => {
  //       setIsLoading(false);
  //       alert('Login successful!');
  //     }, 1500);
  //   };

  return (
    <div className="login-page">
      {/* Custom CSS */}
      <style jsx>{`
        .login-page {
          min-height: 100vh;
          background: linear-gradient(135deg, #0a2463 0%, #3e92cc 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
        }

        .login-card {
          background: rgba(255, 255, 255, 0.9);
          border-radius: 16px;
          box-shadow: 0 15px 35px rgba(0, 0, 0, 0.2);
          overflow: hidden;
          width: 100%;
          max-width: 400px;
        }

        .login-header {
          padding: 30px 0;
          text-align: center;
          background: rgba(255, 255, 255, 0.8);
        }

        .cmh-logo {
          width: 120px;
          margin-bottom: 10px;
        }

        .login-form {
          padding: 30px;
        }

        .form-control {
          border-radius: 50px;
          padding: 12px 20px;
          height: auto;
          background: rgba(255, 255, 255, 0.8);
          border: 1px solid #ddd;
          box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.1);
          transition: all 0.3s;
        }

        .form-control:focus {
          box-shadow: 0 0 0 0.25rem rgba(62, 146, 204, 0.25);
          border-color: #3e92cc;
          background: #fff;
        }

        .input-group {
          margin-bottom: 20px;
        }

        .input-group-text {
          border-radius: 50px 0 0 50px;
          background-color: #f8f9fa;
          padding: 0 15px;
        }

        .login-btn {
          border-radius: 50px;
          padding: 12px;
          background: linear-gradient(90deg, #0a2463 0%, #3e92cc 100%);
          border: none;
          font-weight: bold;
          letter-spacing: 1px;
          transition: all 0.3s;
        }

        .login-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 5px 15px rgba(10, 36, 99, 0.4);
        }

        .login-btn:active {
          transform: translateY(0);
        }

        .forgot-password {
          color: #3e92cc;
          transition: all 0.3s;
        }

        .forgot-password:hover {
          color: #0a2463;
        }

        .social-login {
          display: flex;
          justify-content: center;
          margin-top: 20px;
        }

        .social-icon {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: #f8f9fa;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 10px;
          color: #555;
          transition: all 0.3s;
          cursor: pointer;
        }

        .social-icon:hover {
          transform: translateY(-3px);
          box-shadow: 0 5px 10px rgba(0, 0, 0, 0.1);
        }

        .sign-up {
          text-align: center;
          margin-top: 20px;
          color: #555;
        }

        .sign-up a {
          color: #3e92cc;
          font-weight: bold;
        }
      `}</style>

      <div style={cardAnimation} className="login-card">
        <div className="login-header">
          <div style={logoAnimation}>
            <div className="d-flex justify-content-center">
              <svg className="cmh-logo" viewBox="0 0 200 100">
                <path
                  d="M30,70 Q50,20 70,70 T110,70"
                  fill="none"
                  stroke="#0a2463"
                  strokeWidth="6"
                />
                <text
                  x="50"
                  y="90"
                  fontFamily="Arial"
                  fontSize="36"
                  fontWeight="bold"
                  fill="#0a2463"
                >
                  CMH
                </text>
              </svg>
            </div>
            <h4 className="mt-2 text-dark">Admin Login</h4>
            {/* {userId && (
              <>
                <h5 className="mt-2 text-dark">
                  👋 Welcome to the Admin Panel
                </h5>
                <div className="sign-up text-center mt-3">
                  <p>
                  Already logged in? <Link to="/home">Go to Home</Link>
                  </p>
                </div>
              </>
            )} */}
          </div>
        </div>
        {/* {!userId && ( */}
            <>
        <div className="login-form">
          <form onSubmit={handleSubmit}>
            <div className="input-group">
              <span className="input-group-text">
                <FaEnvelope />
              </span>
              <input
                type="email"
                className="form-control"
                placeholder="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="input-group">
              <span className="input-group-text">
                <FaLock />
              </span>
              <input
                type="password"
                className="form-control"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <div className="d-flex justify-content-between mb-4">
              <div className="form-check">
                <input
                  className="form-check-input"
                  type="checkbox"
                  id="rememberMe"
                />
                <label className="form-check-label" htmlFor="rememberMe">
                  Remember me
                </label>
              </div>
              {/* <a href="#" className="forgot-password">Forgot password?</a> */}
            </div>

            <button
              type="submit"
              className="btn login-btn text-white w-100"
              disabled={isLoading}
            >
              {isLoading ? (
                <span
                  className="spinner-border spinner-border-sm me-2"
                  role="status"
                  aria-hidden="true"
                ></span>
              ) : null}
              {isLoading ? "Signing In..." : "Sign In"}
            </button>
          </form>
          {/* <div className='d-flex justify-content-between mt-4'>
          <button 
              type="submit" 
              className="btn login-btn text-white w-100"
              disabled={isLoading}
            >
              Go to Home
            </button>
            <button 
              type="submit" 
              className="btn login-btn text-white w-100"
              disabled={isLoading}
            >
              {isLoading ? (
                <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
              ) : null}
              {isLoading ? 'Signing In...' : 'Sign In'}
            </button>
          </div> */}

          {/* <div className="social-login">
            <div className="social-icon">
              <i className="bi bi-facebook"></i>
            </div>
            <div className="social-icon">
              <i className="bi bi-google"></i>
            </div>
            <div className="social-icon">
              <i className="bi bi-linkedin"></i>
            </div>
          </div> */}
          {/* {userId && (
            <div className="sign-up text-center mt-3">
              <p>
                Already logged in? <a href="/home">Go to Home</a>
              </p>
            </div>
          )} */}
        </div>
        </>
        {/* )} */}
      </div>
    </div>
  );
};

export default Login;
