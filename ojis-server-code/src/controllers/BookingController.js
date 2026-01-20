import Booking from "../models/Booking.js";
import User from "../models/User.js";
import nodemailer from "nodemailer";
import Stripe from "stripe";
import dotenv from "dotenv";

// @desc    Create a new booking
// @route   POST /api/bookings
export const createBooking = async (req, res) => {
  try {
    const newBooking = new Booking(req.body);
    await newBooking.save();
    res
      .status(201)
      .json({ message: "Booking created successfully!", booking: newBooking });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error creating booking", error: error.message });
  }
};
export const getMyBookings = async (req, res) => {
  try {
    const userId = req.body.userId;

    if (!userId) {
      return res.status(401).json({ message: "User not authenticated" });
    }

    const bookings = await Booking.find({ userId }).sort({ createdAt: -1 });

    res.status(200).json({
      status: "success",
      results: bookings.length,
      data: bookings,
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: "Error retrieving bookings",
      error: error.message,
    });
  }
};
export const getBookingConfirmationDetails = async (req, res) => {
  try {
    const { userId } = req.params;

    // Find the most recent booking for this user
    const latestBooking = await Booking.findOne({
      userId: userId,
    })
      .sort({ createdAt: -1 })
      .lean();

    // Find user details
    const userDetails = await User.findById(userId)
      .select("firstName lastName email whatsAppNumber")
      .lean();

    if (!latestBooking || !userDetails) {
      return res.status(404).json({
        message: "Booking or User not found",
      });
    }

    res.status(200).json({
      booking: latestBooking,
      user: userDetails,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error fetching booking details",
      error: error.message,
    });
  }
};

const createTransporter = () => {
  return nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 587,
    secure: false, // Use TLS
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
    tls: {
      rejectUnauthorized: false, // Only for testing, not recommended for production
    },
  });
};

// export const sendBookingConfirmationEmail = async (req, res) => {
//   console.log({
//     SMTP_HOST: process.env.SMTP_HOST,
//     SMTP_PORT: process.env.SMTP_PORT,
//     SMTP_USER: process.env.SMTP_USER,
//     SMTP_PASS: process.env.SMTP_PASS,
//     EMAIL_FROM: process.env.EMAIL_FROM
//   });
//   try {
//     const { booking, user } = req.body;

//     // Configure nodemailer transporter
//     const transporter = nodemailer.createTransport({
//       host: process.env.SMTP_HOST,
//       port: Number(process.env.SMTP_PORT),
//       secure: false,
//       auth: {
//         user: process.env.SMTP_USER,
//         pass: process.env.SMTP_PASS
//       },
//       tls: {
//         ciphers: 'SSLv3',
//         rejectUnauthorized: false          // Helps avoid strict TLS cert issues
//       }
//     });

//     // Email content
//     const mailOptions = {
//       from: `"MKV Reservation" <${process.env.EMAIL_FROM}>`,
//       to: 'rameez1071@outlook.com',
//       subject: '🛎️ Booking Confirmation - MKV',
//       html: `
//             <!DOCTYPE html>
//             <html>
//             <head>
//               <meta charset="UTF-8">
//               <meta name="viewport" content="width=device-width, initial-scale=1.0">
//               <title>Booking Confirmation</title>
//               <style>
//                 body {
//                   font-family: Arial, sans-serif;
//                   margin: 0;
//                   padding: 0;
//                   background-color: #f5f5f5;
//                 }
//                 .container {
//                   max-width: 600px;
//                   margin: 0 auto;
//                   background: white;
//                   border: 1px solid #e0e0e0;
//                 }
//                 .header {
//                   background-color: #F29C1F;
//                   padding: 15px 0;
//                   border-bottom: 4px solid #F29C1F;
//                 }
//                 .logo-section {
//                   display: flex;
//                   align-items: center;
//                   padding: 0 20px;
//                 }
//                 .logo {
//                   width: 60px;
//                   height: 60px;
//                   background-color: #F29C1F;
//                   border-radius: 50%;
//                   display: flex;
//                   align-items: center;
//                   justify-content: center;
//                 }
//                 .booking-info {
//                   margin-left: 15px;
//                 }
//                 .booking-info h2 {
//                   margin: 0;
//                   font-size: 20px;
//                   font-weight: bold;
//                 }
//                 .booking-info p {
//                   margin: 0;
//                   font-size: 14px;
//                   color: #555;
//                 }
//                 .content {
//                   padding: 20px;
//                 }
//                 .section-title {
//                   font-size: 22px;
//                   font-weight: bold;
//                   margin-bottom: 20px;
//                 }
//                 .car-info {
//                   display: flex;
//                   justify-content: space-between;
//                   align-items: center;
//                   margin-bottom: 20px;
//                 }
//                 .car-details {
//                   flex: 1;
//                 }
//                 .car-image {
//                   width: 80px;
//                   height: 60px;
//                   background-color: #f0f0f0;
//                   border-radius: 4px;
//                   overflow: hidden;
//                 }
//                 .car-image img {
//                   width: 100%;
//                   height: 100%;
//                   object-fit: cover;
//                 }
//                    .pickup-dropofff {
//                   display: flex;
//                   justify-content: space-between;
//                   align-items: flex-start;
//                   width: 100%;
//                   gap: 50px;
//                 }
//                   .pickup-dropofff > div {
//                   flex: 1;
//                 }
//                .pickup-dropoff {
//                   display: flex;
//                   justify-content: space-between;
//                   align-items: flex-start;
//                   width: 100%;
//                   gap: 20px; /* optional for some breathing space */
//                 }

//                 .pickup-dropoff > div {
//                   flex: 1; /* Makes both child divs take equal width */
//                   width: 100%;
//                 }

//                 .pickup, .dropoff {
//                   flex: 1;
//                 }
//                 .pickup h3, .dropoff h3 {
//                   margin-top: 0;
//                   margin-bottom: 15px;
//                 }

//                 .info-row {
//                   display: flex;
//                   align-items: center;
//                   margin-bottom: 10px;
//                 }
//                 .info-row i {
//                   margin-right: 10px;
//                   color: #F29C1F;
//                   font-style: normal;
//                 }
//                 .pricing {
//                   margin-top: 20px;
//                   width: 100%;
//                 }

//                 .price-row {
//                   width: 100%;
//                   margin-bottom: 10px;
//                   overflow: hidden; /* Clear floats */
//                 }

//                 .price-label {
//                   float: left;
//                 }

//                 .price-value {
//                   float: right;
//                 }

//                 .price-row.total {
//                   font-weight: bold;
//                   border-top: 1px solid #e0e0e0;
//                   padding-top: 10px;
//                   margin-top: 10px;
//                 }
//                 .divider {
//                   height: 1px;
//                   background-color: #e0e0e0;
//                   margin: 15px 0;
//                 }
//                 .payment-info {
//                   margin-top: 20px;
//                 }
//                 .payment-row {
//                   display: flex;
//                   justify-content: space-between;
//                   margin-bottom: 5px;
//                 }
//                 .payment-row.advance {
//                   color: #28a745;
//                 }
//                 .payment-row.remaining {
//                   color: #dc3545;
//                   font-weight: bold;
//                   font-size: 18px;
//                 }
//                .spacer-heading {
//                   min-height: 1em;
//                   visibility: hidden;
//                 }
//               </style>
//             </head>
//             <body>
//               <div class="container">
//                 <div class="header">
//                   <div class="logo-section">
//                     <div class="logo">
//                       <img src="server.prowarrentytracker.com/MKV Logo (1).png" alt="Logo" style="width: 40px;">
//                     </div>
//                     <div class="booking-info">
//                       <h2>New Booking</h2>
//                       <p>Source: Website</p>
//                     </div>
//                   </div>
//                 </div>

//                 <div class="content">
//                   <div class="section-title">Booking Details</div>

//                   <div class="car-info">
//                     <div class="car-details">
//                       <strong>Car Model:</strong> ${booking.carModel || 'Lamborghini Urus Mansory'}
//                     </div>
//                    <div class="car-image">
//                     <img src="${booking.vehiclePhotos?.[0]}" alt="Car Image">
//                   </div>
//                   </div>

//                   <div class="pickup-dropoff" >
//                     <div class="pickup">
//                       <h3>Pickup Details</h3>
//                       <div class="info-row">
//                         <i>🗓️</i> <span>Date: ${booking.pickupDate}</span>
//                       </div>
//                       <div class="info-row">
//                         <i>🕐</i> <span>Time: ${booking.startTime}</span>
//                       </div>
//                       <div class="info-row">
//                         <i>📍</i> <span>City: ${booking.pickupCity}</span>
//                       </div>
//                     </div>

//                     <div class="dropoff">
//                       <h3>Drop Off Details</h3>
//                       <div class="info-row">
//                         <i>🗓️</i> <span>Date: ${booking.dropoffDate}</span>
//                       </div>
//                       <div class="info-row">
//                         <i>🕐</i> <span>Time: ${booking.endTime}</span>
//                       </div>
//                       <div class="info-row">
//                         <i>📍</i> <span>City: ${booking.dropoffCity}</span>
//                       </div>
//                     </div>
//                   </div>

//                    <h3 style="margin-top: 10; margin-bottom: 0px;">Pricing Details</h3>
//                   <div class="pickup-dropofff">
//                     <div>
//                       <h5>Rental Amount</h5>
//                       <h5>Total Vat 5%</h5>
//                       <h5>Delivery fee</h5>
//                       <h5>Zero Deposit Fee / Deposit Amount</h5>
//                       <h5>Total Rental Amount </h5>
//                     </div>

//                     <div class="" style="margin-top: 10px;">
//                      <p>AED ${Number(booking.totalRent || 0).toFixed(0)} </p>
//                      <p>AED ${Number(booking.vatAmount || 0).toFixed(0)} </p>
//                      <p>AED ${Number(booking.deliveryFee || 0).toFixed(0)} </p>
//                      <p>AED ${Number(booking.depositeAmount || 0).toFixed(0)} </p>
//                      <p>AED ${Number(booking.totalWithVAT || 0).toFixed(0)} </p>
//                     </div>
//                   </div>

//                   <div class="divider"></div>

//                   <div class="payment-info">
//                     <div class="payment-row advance">
//                       <span>Advance payment online</span>
//                       <span>AED ${Number(0 || 0).toFixed(0)}</span>
//                     </div>
//                     <div class="payment-row remaining">
//                       <span>Remaining on delivery</span>
//                       <span>AED ${Number(booking.totalWithVAT || 0).toFixed(0)}</span>
//                     </div>
//                   </div>

//                   <div class="divider"></div>

//                    <h3> Client Details</h3>
//                   <div class="pickup-dropoff">
//                     <div class="">
//                       <h5> First Name</h5>
//                       <h5>Last Name</h5>
//                       <h5>Email</h5>
//                       <h5> WhatsApp Number</h5>
//                       <h5>City</h5>
//                       <h5>Country</h5>
//                       <h5> Billing Address</h5>
//                     </div>

//                     <div style="margin-top: 10px;">
//                      <p> ${(user.firstName)} </p>
//                      <p> ${(user.lastName)} </p>
//                      <p> ${(user.email)} </p>
//                      <p> ${(user.whatsappNumber)} </p>
//                      <p> ${(user.city)} </p>
//                      <p> ${(user.country)} </p>
//                      <p> ${(user.billingAddress)} </p>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </body>
//             </html>
//             `
//     };

//     await transporter.sendMail(mailOptions);

//     res.status(200).json({
//       message: 'Confirmation email sent successfully',
//       email: user.email
//     });
//   } catch (error) {
//     res.status(500).json({
//       message: 'Failed to send confirmation email',
//       error: error.message
//     });
//   }
// };

export const sendBookingConfirmationEmail = async (req, res) => {
  // console.log("\n=== NEW REQUEST STARTED ===");

  try {
    // 1. Verify request received
    // console.log("1. Request headers:", req.headers);
    // console.log("2. Request body:", JSON.stringify(req.body, null, 2));

    // 2. Destructure with validation
    const { booking, user } = req.body || {};
    if (!booking || !user) {
      // console.error("Missing booking or user data");
      return res.status(400).json({ error: "Invalid request format" });
    }

    console.log("3. Customer email to send to:", user.email);

    // 3. Verify transporter configuration
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT),
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
      tls: { rejectUnauthorized: false },
    });

    // 4. Verify transporter works
    await transporter.verify().then(() => {
      // console.log("4. SMTP Connection verified");
    });

    // 5. Prepare owner email
    const ownerMailOptions = {
      from: `"MKV Reservation" <${process.env.EMAIL_FROM}>`,
      to: "booking@mkvluxury.com",
      // to: "faizanaliakbar125@gmail.com",
      subject: "🛎️ Booking Confirmation - MKV",
      html: `
            <!DOCTYPE html>
            <html>
            <head>
              <meta charset="UTF-8">
              <meta name="viewport" content="width=device-width, initial-scale=1.0">
              <title>Booking Confirmation</title>
              <style>
                body {
                  font-family: Arial, sans-serif;
                  margin: 0;
                  padding: 0;
                  background-color: #f5f5f5;
                }
                .container {
                  max-width: 600px;
                  margin: 0 auto;
                  background: white;
                  border: 1px solid #e0e0e0;
                }
                .header {
                  background-color: #F29C1F;
                  padding: 15px 0;
                  border-bottom: 4px solid #F29C1F;
                }
                .logo-section {
                  display: flex;
                  align-items: center;
                  padding: 0 20px;
                }
                .logo {
                  width: 60px;
                  height: 60px;
                  background-color: #F29C1F;
                  border-radius: 50%;
                  display: flex;
                  align-items: center;
                  justify-content: center;
                }
                .booking-info {
                  margin-left: 15px;
                }
                .booking-info h2 {
                  margin: 0;
                  font-size: 20px;
                  font-weight: bold;
                }
                .booking-info p {
                  margin: 0;
                  font-size: 14px;
                  color: #555;
                }
                .content {
                  padding: 20px;
                }
                .section-title {
                  font-size: 22px;
                  font-weight: bold;
                  margin-bottom: 20px;
                }
                .car-info {
                  display: flex;
                  justify-content: space-between;
                  align-items: center;
                  margin-bottom: 20px;
                }
                .car-details {
                  flex: 1;
                }
                .car-image {
                  width: 80px;
                  height: 60px;
                  background-color: #f0f0f0;
                  border-radius: 4px;
                  overflow: hidden;
                }
                .car-image img {
                  width: 100%;
                  height: 100%;
                  object-fit: cover;
                }
                   .pickup-dropofff {
                  display: flex;
                  justify-content: space-between;
                  align-items: flex-start;
                  width: 100%;
                  gap: 50px; 
                }
                  .pickup-dropofff > div {
                  flex: 1;
                }
               .pickup-dropoff {
                  display: flex;
                  justify-content: space-between;
                  align-items: flex-start;
                  width: 100%;
                  gap: 20px; /* optional for some breathing space */
                }
                
                .pickup-dropoff > div {
                  flex: 1; /* Makes both child divs take equal width */
                  width: 100%;
                }
                
                .pickup, .dropoff {
                  flex: 1;
                }
                .pickup h3, .dropoff h3 {
                  margin-top: 0;
                  margin-bottom: 15px;
                }
                
                .info-row {
                  display: flex;
                  align-items: center;
                  margin-bottom: 10px;
                }
                .info-row i {
                  margin-right: 10px;
                  color: #F29C1F;
                  font-style: normal;
                }
                .pricing {
                  margin-top: 20px;
                  width: 100%;
                }
                
                .price-row {
                  width: 100%;
                  margin-bottom: 10px;
                  overflow: hidden; /* Clear floats */
                }
                
                .price-label {
                  float: left;
                }
                
                .price-value {
                  float: right;
                }
                
                .price-row.total {
                  font-weight: bold;
                  border-top: 1px solid #e0e0e0;
                  padding-top: 10px;
                  margin-top: 10px;
                }
                .divider {
                  height: 1px;
                  background-color: #e0e0e0;
                  margin: 15px 0;
                }
                .payment-info {
                  margin-top: 20px;
                }
                .payment-row {
                  display: flex;
                  justify-content: space-between;
                  margin-bottom: 5px;
                }
                .payment-row.advance {
                  color: #28a745;
                }
                .payment-row.remaining {
                  color: #dc3545;
                  font-weight: bold;
                  font-size: 18px;
                }
               .spacer-heading {
                  min-height: 1em; 
                  visibility: hidden;
                }
              </style>
            </head>
            <body>
              <div class="container">
                <div class="header">
                  <div class="logo-section">
                    <div class="logo">
                      <img src="server.prowarrentytracker.com/MKV Logo (1).png" alt="Logo" style="width: 40px;">
                    </div>
                    <div class="booking-info">
                      <h2>New Booking</h2>
                      <p>Source: Website</p>
                    </div>
                  </div>
                </div>
        
                <div class="content">
                  <div class="section-title">Booking Details</div>
                  
                  <div class="car-info">
                    <div class="car-details">
                      <strong>Car Model:</strong> ${
                        booking.carModel || "Lamborghini Urus Mansory"
                      }
                    </div>
                   <div class="car-image">
                    <img src="${booking.vehiclePhotos?.[0]}" alt="Car Image">
                  </div>
                  </div>
        
                  <div class="pickup-dropoff" >
                    <div class="pickup">
                      <h3>Pickup Details</h3>
                      <div class="info-row">
                        <i>🗓️</i> <span>Date: ${booking.pickupDate}</span>
                      </div>
                      <div class="info-row">
                        <i>🕐</i> <span>Time: ${booking.startTime}</span>
                      </div>
                      <div class="info-row">
                        <i>📍</i> <span>City: ${booking.pickupCity}</span>
                      </div>
                    </div>
                    
                    <div class="dropoff">
                      <h3>Drop Off Details</h3>
                      <div class="info-row">
                        <i>🗓️</i> <span>Date: ${booking.dropoffDate}</span>
                      </div>
                      <div class="info-row">
                        <i>🕐</i> <span>Time: ${booking.endTime}</span>
                      </div>
                      <div class="info-row">
                        <i>📍</i> <span>City: ${booking.dropoffCity}</span>
                      </div>
                    </div>
                  </div>

                   <h3 style="margin-top: 10; margin-bottom: 0px;">Pricing Details</h3>
                  <div class="pickup-dropofff">
                    <div>
                      <h5>Rental Amount</h5>
                      <h5>Total Vat 5%</h5>
                      <h5>Delivery fee</h5>
                      <h5>Zero Deposit Fee / Deposit Amount</h5>
                      <h5>Total Rental Amount </h5>
                    </div>
                    
                    <div class="" style="margin-top: 10px;">
                     <p>AED ${Number(booking.totalRent || 0).toFixed(0)} </p>
                     <p>AED ${Number(booking.vatAmount || 0).toFixed(0)} </p>
                     <p>AED ${Number(booking.deliveryFee || 0).toFixed(0)} </p>
                     <p>AED ${Number(booking.depositeAmount || 0).toFixed(
                       0
                     )} </p>
                     <p>AED ${Number(booking.totalWithVAT || 0).toFixed(0)} </p>
                    </div>
                  </div>
                  
                
                  
                  <div class="divider"></div>
                  
                  <div class="payment-info">
                    <div class="payment-row advance">
                      <span>Advance payment online</span>
                      <span>AED ${Number(0 || 0).toFixed(0)}</span>
                    </div>
                    <div class="payment-row remaining">
                      <span>Remaining on delivery</span>
                      <span>AED ${Number(booking.totalWithVAT || 0).toFixed(
                        0
                      )}</span>
                    </div>
                  </div>

                  <div class="divider"></div>

                   <h3> Client Details</h3>
                  <div class="pickup-dropoff">
                    <div class="">
                      <h5> First Name</h5>
                      <h5>Last Name</h5>
                      <h5>Email</h5>
                      <h5> WhatsApp Number</h5>
                      
                    </div>
                    
                    <div style="margin-top: 10px;">
                     <p> ${user.firstName} </p>
                     <p> ${user.lastName} </p>
                     <p> ${user.email} </p>
                     <p> ${user.whatsappNumber} </p>
                    </div>
                  </div>
                </div>
              </div>
            </body>
            </html>  `,
    };

    // console.log("Sending to customer email:", user.email);
    // Email to CUSTOMER (simple booking confirmation content)
    const customerMailOptions = {
      from: `"MKV Reservation" <${process.env.EMAIL_FROM}>`,
      to: user.email,
      subject: "🛎️ Booking Confirmation - MKV",
      html: `
  <!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Booking Confirmation - MKV</title>
  <style type="text/css">
    /* Mobile-specific styles */
    @media only screen and (max-width: 600px) {
      .desktop-view {
        display: none !important;
      }
      .mobile-view {
        display: block !important;
        width: 100% !important;
      }
      .mobile-full-width {
        width: 100% !important;
      }
      .mobile-section {
        margin-bottom: 25px !important;
        display: block !important;
      }
      .mobile-padding {
        padding: 15px !important;
      }
      .mobile-text-left {
        text-align: left !important;
      }
      .mobile-image-grid {
        width: 100% !important;
      }
      .mobile-image-cell {
        display: inline-block !important;
        width: 48% !important;
        padding-right: 2% !important;
      }
      .mobile-image-grid img {
    max-width: 100% !important;
    height: auto !important;
  }
    }
    /* Desktop-specific styles */
    @media only screen and (min-width: 601px) {
      .mobile-view {
        display: none !important;
      }
      .desktop-view {
        display: block !important;
      }
    }
  </style>
</head>
<body style="margin:0; padding:0; font-family: Arial, sans-serif;">

<!-- Main Container -->
<table width="100%" border="0" cellspacing="0" cellpadding="0" bgcolor="#ffffff">
  <tr>
    <td align="center">
      <!-- Email Card -->
      <table width="100%" max-width="800" border="0" cellspacing="0" cellpadding="0" bgcolor="#ffffff" style="border-radius: 16px; border: 1px solid #eeeeee;">
        <tr>
          <td class="mobile-padding" style="padding: 30px;">
            
            <!-- Header Section -->
            <table width="100%" border="0" cellspacing="0" cellpadding="0">
              <tr>
                <td width="80" valign="middle">
              <table width="80" height="80" style="background-color: #E5F9EE; border-radius: 50%; text-align: center;" cellpadding="0" cellspacing="0" role="presentation">
  <tr>
    <td align="center" valign="middle">
      <img src="https://server.supercarexperiencedubai.com/uploads/vehicles/green%20tick%20(2).png" alt="Verified Icon" width="48" height="48" style="display: block;" />
    </td>
  </tr>
</table>

                </td>
                <td align="right" valign="middle">
                  <img src="https://server.supercarexperiencedubai.com/uploads/vehicles/MKV%20Logo%20(1).png" alt="MKV Logo" width="80" style="display: block;">
                </td>
              </tr>
            </table>

            <!-- Title Section -->
            <table width="100%" border="0" cellspacing="0" cellpadding="0" style="margin-top: 20px;">
              <tr>
                <td>
                  <h2 style="font-size: 24px; font-weight: bold; margin: 0 0 10px; color: #000000; text-align: left;">Thank you for your reservation.</h2>
                  <p style="font-size: 16px; color: #666666; margin: 0 0 30px; text-align: left;">Our agent will contact you shortly to assist further.</p>
                </td>
              </tr>
            </table>

            <!-- Booking Summary -->
            <table width="100%" border="0" cellspacing="0" cellpadding="0" bgcolor="#f5f5f5" style="border-radius: 12px; margin-bottom: 30px;">
              <tr>
                <td class="mobile-padding" style="padding: 20px;">
                  <h2 style="font-size: 24px; font-weight: bold; margin: 0 0 15px; color: #000000;">Booking Summary</h2>
                  
                  <!-- Car Model -->
                  <table width="100%" border="0" cellspacing="0" cellpadding="0" style="margin-bottom: 15px;">
                    <tr>
                      <td width="30" valign="top">🚗</td>
                      <td>
                        <span style="color: #000000;">Car Model:</span>
                        <span style="font-weight: bold; color: #000000;"> ${
                          booking.carModel || ""
                        }</span>
                      </td>
                    </tr>
                  </table>

                  <!-- Desktop View (Hidden on Mobile) -->
                 <div class="desktop-view">
  <!-- Top Section: Pickup and Drop-off Details -->
  <table width="100%" border="0" cellspacing="0" cellpadding="0" style="margin-bottom: 30px;">
    <tr>
      <!-- Pickup Details -->
      <td width="50%" valign="top" style="padding-right: 15px;">
        <h3 style="font-size: 18px; font-weight: bold; margin: 0 0 15px; padding-bottom: 8px; border-bottom: 1px solid #eeeeee; color: #000000;">Pickup Details</h3>
        <table width="100%" border="0" cellspacing="0" cellpadding="0">
          <tr>
            <td width="30" valign="top">📅</td>
            <td><strong>Date:</strong> ${booking.pickupDate || "15/04/2025"}</td>
          </tr>
          <tr>
            <td width="30" valign="top">⏰</td>
            <td><strong>Time:</strong> ${booking.startTime || "01:15 PM"}</td>
          </tr>
          <tr>
            <td width="30" valign="top">📍</td>
            <td><strong>City:</strong> ${booking.pickupCity || "Dubai"}</td>
          </tr>
        </table>
      </td>

      <!-- Drop Off Details -->
      <td width="50%" valign="top" style="padding-left: 15px;">
        <h3 style="font-size: 18px; font-weight: bold; margin: 0 0 15px; padding-bottom: 8px; border-bottom: 1px solid #eeeeee; color: #000000;">Drop Off Details</h3>
        <table width="100%" border="0" cellspacing="0" cellpadding="0">
          <tr>
            <td width="30" valign="top">📅</td>
            <td><strong>Date:</strong> ${booking.dropoffDate || "28/04/2025"}</td>
          </tr>
          <tr>
            <td width="30" valign="top">⏰</td>
            <td><strong>Time:</strong> ${booking.endTime || "01:15 PM"}</td>
          </tr>
          <tr>
            <td width="30" valign="top">📍</td>
            <td><strong>City:</strong> ${booking.dropoffCity || "Dubai"}</td>
          </tr>
        </table>
      </td>
    </tr>
  </table>

<!-- Vehicle Images Section -->
<table width="100%" border="0" cellspacing="0" cellpadding="0" style="margin-bottom: 30px;">
  <tr>
    <td>
      <h3 style="font-size: 18px; font-weight: bold; margin: 0 0 15px; padding-bottom: 8px; border-bottom: 1px solid #eeeeee; color: #000000;">Vehicle Images</h3>
      <table width="100%" border="0" cellspacing="0" cellpadding="0">
        <tr>
          <td>
            <!-- Dynamically generate rows without empty cells -->
            ${(() => {
              const photos = booking.vehiclePhotos || [];
              let rows = [];
              for (let i = 0; i < photos.length; i += 3) {
                const rowPhotos = photos.slice(i, i + 3);
                rows.push(`
                  <tr>
                    ${rowPhotos.map(img => `
                      <td width="33.33%" style="padding-right: 5px; padding-bottom: 5px;">
                        <img src="${img}" alt="Car Image" width="100%" style="border-radius: 8px; display: block; max-width: 100%;">
                      </td>
                    `).join('')}
                  </tr>
                `);
              }
              return rows.join('');
            })()}
          </td>
        </tr>
      </table>
    </td>
  </tr>
</table>

  <!-- Pricing Details Section -->
  <table width="100%" border="0" cellspacing="0" cellpadding="0">
    <tr>
      <td>
        <h3 style="font-size: 18px; font-weight: bold; margin: 0 0 12px; padding-bottom: 6px; border-bottom: 1px solid #eeeeee; color: #000000;">Pricing Details</h3>
        <table width="100%" border="0" cellspacing="0" cellpadding="0">
          <tr>
            <!-- Left Column -->
            <td width="50%" valign="top" style="padding-right: 10px;">
              <table width="100%" border="0" cellspacing="0" cellpadding="0">
                <tr>
                  <td style="padding-bottom: 4px;">
                    <span style="color: #000000;">Total Rent:</span>
                    <span style="font-weight: bold; color: #000000;"> AED ${Math.round(Number(booking.totalRent || 0))}</span>
                  </td>
                </tr>
                <tr>
                  <td style="padding-bottom: 4px;">
                    <span style="color: #000000;">Delivery Fee:</span>
                    <span style="font-weight: bold; color: #000000;"> AED ${Math.round(Number(booking.deliveryFee || 0))}</span>
                  </td>
                </tr>
              </table>
            </td>
            <!-- Right Column -->
            <td width="50%" valign="top" style="padding-left: 10px;">
              <table width="100%" border="0" cellspacing="0" cellpadding="0">
                <tr>
                  <td style="padding-bottom: 4px;">
                    <span style="color: #000000;">Deposit / Zero Deposit Fee:</span>
                    <span style="font-weight: bold; color: #000000;"> AED ${Math.round(Number(booking.depositeAmount || 0))}</span>
                  </td>
                </tr>
                <tr>
                  <td style="padding-bottom: 4px;">
                    <span style="color: #000000;">Final Amount:</span>
                    <span style="font-weight: bold; color: #000000;"> AED ${Math.round(Number(booking.totalWithVAT || 0))}</span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</div>

                  <!-- Mobile View (Hidden on Desktop) -->
                  <div class="mobile-view" style="display: none;">
                    <!-- Pickup Details -->
                    <div class="mobile-section">
                      <h3 style="font-size: 18px; font-weight: bold; margin: 0 0 15px; padding-bottom: 8px; border-bottom: 1px solid #eeeeee; color: #000000;">Pickup Details</h3>
                      <table width="100%" border="0" cellspacing="0" cellpadding="0">
                        <tr>
                          <td width="30" valign="top">📅</td>
                          <td><strong>Date:</strong> ${
                            booking.pickupDate || "15/04/2025"
                          }</td>
                        </tr>
                        <tr>
                          <td width="30" valign="top">⏰</td>
                          <td><strong>Time:</strong> ${
                            booking.startTime || "01:15 PM"
                          }</td>
                        </tr>
                        <tr>
                          <td width="30" valign="top">📍</td>
                          <td><strong>City:</strong> ${
                            booking.pickupCity || "Dubai"
                          }</td>
                        </tr>
                      </table>
                    </div>

                    <!-- Drop Off Details -->
                    <div class="mobile-section">
                      <h3 style="font-size: 18px; font-weight: bold; margin: 0 0 15px; padding-bottom: 8px; border-bottom: 1px solid #eeeeee; color: #000000;">Drop Off Details</h3>
                      <table width="100%" border="0" cellspacing="0" cellpadding="0">
                        <tr>
                          <td width="30" valign="top">📅</td>
                          <td><strong>Date:</strong> ${
                            booking.dropoffDate || "28/04/2025"
                          }</td>
                        </tr>
                        <tr>
                          <td width="30" valign="top">⏰</td>
                          <td><strong>Time:</strong> ${
                            booking.endTime || "01:15 PM"
                          }</td>
                        </tr>
                        <tr>
                          <td width="30" valign="top">📍</td>
                          <td><strong>City:</strong> ${
                            booking.dropoffCity || "Dubai"
                          }</td>
                        </tr>
                      </table>
                    </div>

                    <!-- Pricing Details -->
                    <div class="mobile-section">
                      <h3 style="font-size: 18px; font-weight: bold; margin: 0 0 12px; padding-bottom: 6px; border-bottom: 1px solid #eeeeee; color: #000000;">Pricing Details</h3>
                      <table width="100%" border="0" cellspacing="0" cellpadding="0">
                        <tr>
                          <td style="padding-bottom: 4px;">
                            <span style="color: #000000;">Total Rent:</span>
                            <span style="font-weight: bold; color: #000000;"> AED ${Math.round(Number(booking.totalRent || 0))}</span>
                          </td>
                        </tr>
                        <tr>
                          <td style="padding-bottom: 4px;">
                            <span style="color: #000000;">Delivery Fee:</span>
                            <span style="font-weight: bold; color: #000000;"> AED ${Math.round(Number(booking.deliveryFee || 0))}</span>
                          </td>
                        </tr>
                        <tr>
                          <td style="padding-bottom: 4px;">
                            <span style="color: #000000;">Deposit / Zero Deposit Fee:</span>
                            <span style="font-weight: bold; color: #000000;"> AED ${Math.round(Number(booking.depositeAmount || 0))}</span>
                          </td>
                        </tr>
                        <tr>
                          <td style="padding-bottom: 4px;">
                            <span style="color: #000000;">Final Amount:</span>
                            <span style="font-weight: bold; color: #000000;"> AED ${Math.round(Number(booking.totalWithVAT || 0))}</span>
                          </td>
                        </tr>
                      </table>
                    </div>

                    <!-- Vehicle Images -->
<div class="mobile-section">
  <h3 style="font-size: 18px; font-weight: bold; margin: 0 0 15px; padding-bottom: 8px; border-bottom: 1px solid #eeeeee; color: #000000;">Vehicle Images</h3>
  <table class="mobile-image-grid" width="100%" border="0" cellspacing="0" cellpadding="0">
    <tr>
      <td>
        <table width="100%" border="0" cellspacing="0" cellpadding="0">
          <!-- Row 1: Images 1-2 -->
          <tr>
            ${booking.vehiclePhotos?.slice(0, 2).map(img => `
              <td class="mobile-image-cell" width="50%" style="padding-right: 5px; padding-bottom: 5px;">
                <img src="${img}" alt="Car Image" width="100%" style="border-radius: 8px; display: block; max-width: 100%;">
              </td>
            `).join('')}
          </tr>
          
          <!-- Row 2: Images 3-4 -->
          ${booking.vehiclePhotos?.length > 2 ? `
          <tr>
            ${booking.vehiclePhotos?.slice(2, 4).map(img => `
              <td class="mobile-image-cell" width="50%" style="padding-right: 5px; padding-bottom: 5px;">
                <img src="${img}" alt="Car Image" width="100%" style="border-radius: 8px; display: block; max-width: 100%;">
              </td>
            `).join('')}
          </tr>
          ` : ''}
          
          <!-- Row 3: Images 5-6 -->
          ${booking.vehiclePhotos?.length > 4 ? `
          <tr>
            ${booking.vehiclePhotos?.slice(4, 6).map(img => `
              <td class="mobile-image-cell" width="50%" style="padding-right: 5px; padding-bottom: 5px;">
                <img src="${img}" alt="Car Image" width="100%" style="border-radius: 8px; display: block; max-width: 100%;">
              </td>
            `).join('')}
          </tr>
          ` : ''}
          
          <!-- Row 4: Images 7-8 -->
          ${booking.vehiclePhotos?.length > 6 ? `
          <tr>
            ${booking.vehiclePhotos?.slice(6, 8).map(img => `
              <td class="mobile-image-cell" width="50%" style="padding-right: 5px; ${booking.vehiclePhotos?.length > 7 ? 'padding-bottom: 5px;' : ''}">
                <img src="${img}" alt="Car Image" width="100%" style="border-radius: 8px; display: block; max-width: 100%;">
              </td>
            `).join('')}
            ${booking.vehiclePhotos?.length === 7 ? `
              <td class="mobile-image-cell" width="50%"></td> <!-- Empty cell if odd number -->
            ` : ''}
          </tr>
          ` : ''}
        </table>
      </td>
    </tr>
  </table>
</div>
                  </div>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>
    </td>
  </tr>
</table>
</body>
</html>
`,
    };

    const ownerResult = await transporter.sendMail(ownerMailOptions);
    // console.log("6. Owner email sent:", ownerResult.response);

    // 8. Validate customer email
    if (!user.email) throw new Error("No customer email provided");

    // console.log("7. Attempting to send customer email to:", user.email);
    const customerResult = await transporter.sendMail(customerMailOptions);
    // console.log("8. Customer email sent:", customerResult.response);

    return res.status(200).json({
      success: true,
      ownerEmail: ownerResult.response,
      customerEmail: customerResult.response,
    });
  } catch (error) {
    console.error("!!! ERROR:", error);
    console.error("Full error stack:", error.stack);
    return res.status(500).json({
      error: error.message,
      details: process.env.NODE_ENV === "development" ? error.stack : undefined,
    });
  } finally {
    console.log("=== REQUEST COMPLETED ===\n");
  }
};

export const updateuserid = async (req, res) => {
  const { bookingId, userId } = req.body; // Get data from the request body

  try {
    // Find the booking by its ID and update the userId field
    const booking = await Booking.findById(bookingId);

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    // Update the userId in the booking
    booking.userId = userId;
    await booking.save(); // Save the updated booking

    // Respond with success
    res
      .status(200)
      .json({ message: "User ID updated in booking successfully" });
  } catch (error) {
    // Handle any errors
    console.error(error);
    res
      .status(500)
      .json({ message: "An error occurred while updating user ID", error });
  }
};

export const createPaymentIntent = async (req, res) => {
  try {
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
    const { amount, payment_method_id } = req.body;

    const convertedAmount = Math.round(amount * 100);

    const paymentIntent = await stripe.paymentIntents.create({
      amount: convertedAmount,
      currency: "aed",
      payment_method: payment_method_id,
      automatic_payment_methods: {
        enabled: true,
        allow_redirects: "never",
      },
    });

    res.send({
      clientSecret: paymentIntent.client_secret,
    });
  } catch (error) {
    console.error("Error creating payment intent:", error);
    res.status(500).send({ error: error.message });
  }
};

export const sendContactEmail = async (req, res) => {
  console.log({
    SMTP_HOST: process.env.SMTP_HOST,
    SMTP_PORT: process.env.SMTP_PORT,
    SMTP_USER: process.env.SMTP_USER,
    SMTP_PASS: process.env.SMTP_PASS,
    EMAIL_FROM: process.env.EMAIL_FROM,
  });
  try {
    const { data } = req.body;
    const { firstname, lastname, email, message } = data;

    // Configure nodemailer transporter
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT),
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
      tls: {
        ciphers: "SSLv3",
        rejectUnauthorized: false, // Helps avoid strict TLS cert issues
      },
    });

    // Email content
    const mailOptions = {
      from: `"MKV Reservation" <${process.env.EMAIL_FROM}>`,
      to: "contact@mkvluxury.com", // admin email
      subject: "🛎️ Booking Inquiry - MKV",
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Booking Inquiry</title>
        </head>
        <body style="font-family: Arial, sans-serif; background-color: #f5f5f5; padding: 20px;">
          <div style="max-width: 600px; margin: auto; background: white; padding: 20px; border-radius: 10px; border: 1px solid #e0e0e0;">
            <h2 style="color: #F0A83C;">New Booking Inquiry</h2>
            <p><strong>First Name:</strong> ${firstname}</p>
            <p><strong>Last Name:</strong> ${lastname}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Message:</strong><br>${message}</p>
            <hr />
            <p style="font-size: 12px; color: gray;">This message was submitted from the MKV website.</p>
          </div>
        </body>
        </html>
      `,
    };

    await transporter.sendMail(mailOptions);

    res.status(200).json({
      message: " Email sent successfully",
      // email: user.email
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to send  email",
      error: error.message,
    });
  }
};

export const createPayment = async (req, res) => {
  const { amount, currency, customer_name } = req.body;

  try {
    const mamopayResponse = await axios.post(
      "https://api.mamopay.com/v1/payment-links",
      {
        amount,
        currency,
        customer_name,
        redirect_url: `${process.env.BASE_URL}/paymentconfirmation`,
        cancel_url: `${process.env.BASE_URL}/paymentfailed`,
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.MAMOPAY_API_KEY}`,
          "Content-Type": "application/json",
        },
      }
    );

    res.json({ url: mamopayResponse.data.url });
  } catch (err) {
    console.error(err.response?.data || err.message);
    res.status(500).json({ error: "Failed to create payment link" });
  }
};
