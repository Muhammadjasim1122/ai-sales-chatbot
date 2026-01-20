import React from "react";
import { GoogleLogin } from "@react-oauth/google";
import { useAuth } from "../context/AuthContext";
import { auth } from "../firebase/Firebase";
import { GoogleAuthProvider, signInWithCredential } from "firebase/auth";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  const callLoginApi = async (loggedInUser) => {
    const formData = new FormData();
    formData.append("email", loggedInUser.email);
    formData.append("authID", loggedInUser.uid);
    formData.append("adminID", 119);

    const apiUrl =
      "https://www.appicfleet.com/appiccar-apis-ojis/appiccar-login.php";

    try {
      const response = await fetch(apiUrl, {
        method: "POST",
        body: formData,
      });
      const data = await response.json();

      if (data.issuccess) {
        localStorage.setItem("userID", data.data.ID);
        localStorage.setItem("authID", loggedInUser.uid);
        alert("Login Successful");
        navigate("/");
      } else {
        alert("Login failed. Please try again.");
      }
    } catch (error) {
      console.error("Error in callLoginApi:", error);
      alert("Network or server error.");
    }
  };

  const handleLoginSuccess = async (googleResponse) => {
    try {
      const { credential } = googleResponse;
      // Convert Google Identity token to Firebase credential
      const googleCredential = GoogleAuthProvider.credential(credential);

      // Sign in to Firebase without opening another popup
      const result = await signInWithCredential(auth, googleCredential);
      const loggedInUser = result.user;

      if (loggedInUser) {
        await callLoginApi(loggedInUser);
      }
    } catch (error) {
      console.error("Firebase sign-in error:", error);
      if (error.code === "auth/popup-closed-by-user") {
        console.warn("Popup closed before completing sign in.");
      } else {
        alert("Login failed. Please try again.");
      }
    }
  };

  const handleLoginFailure = (error) => {
    console.error("Google login failed:", error);
    alert("Google sign-in failed. Please try again.");
  };

  if (user) {
    return (
      <div>
        <h1>Welcome, {user.displayName}</h1>
      </div>
    );
  }

  return (
    <div className="d-flex justify-content-center align-items-center p-4">
      <GoogleLogin
        clientId="322270247673-vpgatli3j21ubavnofsihghd6s4ui1gn.apps.googleusercontent.com"
        buttonText="Sign in with Google"
        onSuccess={handleLoginSuccess}
        onError={handleLoginFailure}
        cookiePolicy="single_host_origin"
        className="google-login-btn"
      />
    </div>
  );
};

export default Login;
