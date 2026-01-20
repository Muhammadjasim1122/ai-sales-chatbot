import express from "express";
import nodemailer from "nodemailer";

const router = express.Router();

router.post("/send-email", async (req, res) => {
  const { email, bookingDetails } = req.body;

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: "your-email@gmail.com",
        pass: "your-email-password",
      },
    });

    const mailOptions = {
      from: "your-email@gmail.com",
      to: email,
      subject: "Booking Confirmation",
      html: `<h3>Booking Details</h3>
             <p>Pickup Date: ${bookingDetails.pickupDate}</p>
             <p>Dropoff Date: ${bookingDetails.dropoffDate}</p>
             <p>Pickup City: ${bookingDetails.pickupCity}</p>
             <p>Dropoff City: ${bookingDetails.dropoffCity}</p>
             <p>Rental Days: ${bookingDetails.rentalDays}</p>
             <p>Total Rent: ${bookingDetails.totalRent}</p>
             <br><p>Thank you for booking with us!</p>`,
    };

    await transporter.sendMail(mailOptions);
    res.status(200).json({ message: "Email sent successfully!" });
  } catch (error) {
    res.status(500).json({ message: "Error sending email", error: error.message });
  }
});

export default router;
