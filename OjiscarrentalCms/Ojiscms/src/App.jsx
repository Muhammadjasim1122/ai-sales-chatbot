import React from "react";
import "./App.css";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { BrowserRouter  as Router, Route, Routes } from 'react-router-dom';
import Home from "./pages/Home";
import Vehicles from "./pages/Vehicles";
import Contact from "./pages/Contact";
import Blog from "./pages/Blog";
import Payment from "./pages/Payment";
import Banner from "./pages/Banner";
import AddVehicle from "./components/AddVehicle";
import EditVehicle from "./components/EditVehicle";
import VehicleDetail from "./components/VehicleDetail";
import ProtectedRoute from "./components/ProtectedRoute";
import ShowBlog from "./components/ShowBlog";
import ContactCom from "./components/ContactCom";
import BlogCom from "./components/BlogCom";
import EditBlog from "./components/EditBlogCom";
import Category from "./pages/Category";
import Brands from "./pages/Brands";
import Faqs from "./pages/Faqs";
import Login from "./pages/Login";
import Termscondition from "./pages/Termscondition";
import Addtermscondition from "./components/Addtermscondition";

const App = () => {
  return (
    <Router>
      <div>
        <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/home" element={<ProtectedRoute><Home /></ProtectedRoute>} />
            <Route path="/vehicles" element={<ProtectedRoute><Vehicles /></ProtectedRoute>} />
            <Route path="/payment" element={<ProtectedRoute><Payment /></ProtectedRoute>} />
            <Route path="/addvehicle" element={<ProtectedRoute><AddVehicle /></ProtectedRoute>} />
            <Route path="/edit-vehicle" element={<ProtectedRoute><EditVehicle /></ProtectedRoute>} />
            <Route path="/vehicle-detail" element={<ProtectedRoute><VehicleDetail /></ProtectedRoute>} />
            <Route path="/contact-us" element={<ProtectedRoute><Contact /></ProtectedRoute>} />
            <Route path="/blogs" element={<ProtectedRoute><Blog /></ProtectedRoute>} />
            <Route path="/addblog" element={<ProtectedRoute><BlogCom /></ProtectedRoute>} />
            <Route path="/edit-blog/:id" element={<ProtectedRoute><EditBlog /> </ProtectedRoute>} />
            <Route path="/banners" element={<ProtectedRoute><Banner /></ProtectedRoute>} />
            <Route path="/categories" element={<ProtectedRoute><Category /></ProtectedRoute>} />
            <Route path="/brands" element={<ProtectedRoute><Brands /></ProtectedRoute>} />
            <Route path="/faqs" element={<ProtectedRoute><Faqs /></ProtectedRoute>} />
                  {/* <Route path="/terms" element={<ProtectedRoute>< Termscondition/></ProtectedRoute>} />
                                    <Route path="/addterms" element={<ProtectedRoute><Addtermscondition/></ProtectedRoute>} /> */}




            <Route path="/blog/ferrari-f80-the-next-evolution-in-performance" element={<ProtectedRoute><ShowBlog /></ProtectedRoute>} />
          </Routes>
        {/* <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/vehicles" element={<Vehicles />} />
          <Route path="/payment" element={<Payment />} />
          <Route path="/addvehicle" element={<AddVehicle />} />
          <Route path="/edit-vehicle" element={<EditVehicle />} />
          <Route path="/vehicle-detail" element={<VehicleDetail />} />
          <Route path="/contact-us" element={<Contact />} />
          <Route path="/blogs" element={<Blog />} />
          <Route path="/addblog" element={<BlogCom />} />
          <Route path="/banners" element={<Banner />} />
          <Route path="/categories" element={<Category />} />
          <Route path="/faqs" element={<Faqs />} />
          <Route
            path="/blog/ferrari-f80-the-next-evolution-in-performance"
            element={<ShowBlog />}
          />
        </Routes> */}
      </div>
    </Router>
  );
};

export default App;
// import { useEffect, useState } from "react";
// import API_BASE_URL from "./config";

// function App() {
//     const [message, setMessage] = useState("");

//     useEffect(() => {
//         fetch(`${API_BASE_URL}/api/test`)
//             .then(response => response.json())
//             .then(data => setMessage(data.message))
//             .catch(error => console.error("Error fetching data:", error));
//     }, []);

//     return (
//         <div>
//             <h1>React + Node.js + Firebase</h1>
//             <p>Message from Backend: {message}</p>
//         </div>
//     );
// }

// export default App;
