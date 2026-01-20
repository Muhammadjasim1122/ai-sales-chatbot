import express from "express";
import { createBooking , getMyBookings  ,sendBookingConfirmationEmail ,getBookingConfirmationDetails , updateuserid ,createPaymentIntent,sendContactEmail} from "../controllers/BookingController.js";

const router = express.Router();

// @route   POST /api/bookings
// @desc    Save a new booking
router.post("/savebookings", createBooking);
router.post("/getmybookings", getMyBookings);
router.get('/booking-confirmation/:userId', getBookingConfirmationDetails);
router.post('/send-confirmation-email', sendBookingConfirmationEmail);
router.post('/send-contact-email', sendContactEmail);
router.post('/updateuserid', updateuserid);
router.post("/create-payment-intent", createPaymentIntent); 
// router.post("/create-payment", createPayment); 



export default router;
