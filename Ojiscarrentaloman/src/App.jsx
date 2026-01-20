import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HomePage from "./pages/Home";
import AboutUsPage from "./pages/AboutUs";
import ContactUsPage from "./pages/ContactUs";
import AllCars from "./pages/AllCars";
import CarDetails from "./pages/CarDetails";
import BlogPage from "./pages/BlogPage";
import BlogDetail from "./pages/BlogDetail";
import BrandPage from "./pages/BrandPage";
import CategoryPage from "./pages/CategoryPage";
import ScrollToTop from "./components/ScrollToTop";
import Fair from './pages/Fair';
import Booking from "./pages/Booking";
import Payment from "./pages/Payment";

import { ContactProvider } from "./context/CreateContext";
import { AuthProvider } from "./context/AuthContext";
import Login from "./components/Login";
import Bookingdetailojis from "./components/Bookingdetailojis";
import Chatbot from "./components/Chatbot";

function App() {
  return (
    <AuthProvider>
      <ContactProvider>
        <Router>
          <ScrollToTop />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about-us" element={<AboutUsPage />} />
            <Route path="/cars" element={<AllCars />} />
            <Route path="/cardetails/:slug" element={<CarDetails />} />
            <Route path="/car/:slug" element={<CarDetails />} />
            <Route path="/contact-us" element={<ContactUsPage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/blog/:slug" element={<BlogDetail />} />
            <Route path="/brand/:brandName" element={<BrandPage />} />
            <Route path="/category/:categoryName" element={<CategoryPage />} />
            <Route path="/fair" element={<Fair />} />
            <Route path="/booking" element={<Booking />} />
            <Route path="/payment" element={<Payment />} />
            {/* <Route path="/bookingdetail" element={<Bookingdetailojis/>} /> */}
            <Route path="login" element={<Login />} />



          </Routes>
        </Router>
        <Chatbot />
      </ContactProvider>
    </AuthProvider>
  );
}

export default App;
