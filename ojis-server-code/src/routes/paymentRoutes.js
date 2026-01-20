import express from "express";
import { createPaymentIntent ,createPayment } from "../controllers/PaymentController.js";

const router = express.Router();


router.post("/create-payment-intent", createPaymentIntent); 
router.post("/create-payment", createPayment); 


export default router;
