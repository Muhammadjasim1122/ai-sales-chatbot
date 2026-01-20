 
import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import User from './src/models/User.js';
import axios from 'axios';
import sendToGallabox from './galabox.js';
import NodeCache from 'node-cache';
// import sendContractMessage from './whatsapp-gallabox.js';
 
// import twilio from 'twilio'
 
import bodyParser from 'body-parser';
import connectDB from './database.js';
import userRoutes from './src/routes/userRoutes.js';
import contactRoutes from "./src/routes/contactRoutes.js";
import bannerRoutes from "./src/routes/bannerRoutes.js";
import vehicleRoutes from "./src/routes/vehicleRoutes.js";
import articleRoutes from "./src/routes/articleRoutes.js";
import categoryRoutes from "./src/routes/categoryRoutes.js";
import faqsRoutes from "./src/routes/faqsRoutes.js";
import BookingRoutes from "./src/routes/BookingRoutes.js";
import emailRoutes from "./src/routes/emailRoutes.js";
import paymentRoutes from "./src/routes/paymentRoutes.js";
import BrandsRoutes from "./src/routes/BrandsRoutes.js";
import sendBookingWhatsappController from "./src/controllers/sendBookingWhatsappController.js";
import path from 'path';
import GallaboxIdentifier from "./src/models/GallaboxIdentifier.js";

 
// Load environment variables
dotenv.config();
connectDB();
 
// Initialize Express app
const app = express();
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ extended: true, limit: "50mb" }));
 
 
// Middleware
app.use(cors());
// app.use(bodyParser.json());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));
app.use(express.json());  // 👈 Required for JSON data
app.use(express.urlencoded({ extended: true })); // 👈 Required for form data
app.use("/uploads", express.static(path.join(process.cwd(), "src", "uploads")));
 
 
 
 
app.use('/api/users', userRoutes);
app.use("/api/contact", contactRoutes);
app.use("/api/banner", bannerRoutes);
app.use("/api/category", categoryRoutes);
app.use("/api/faqs", faqsRoutes);
app.use("/api/vehicle", vehicleRoutes);
app.use("/api/article", articleRoutes);
app.use("/api/bookings", BookingRoutes);
app.use("/api/email", emailRoutes);
app.use("/api/payments", paymentRoutes);
app.use("/api/brands", BrandsRoutes);
app.use('/api/whatsappbookings', sendBookingWhatsappController);
 
 
 
 
 
// const NOMOD_API_KEY = process.env.NOMOD_API_KEY;
// const NOMOD_API_URL = 'https://api.nomod.com/v1';
// app.post('/api/create-payment', async (req, res) => {
//     try {
//       const {
//         currency,
//         item_name,
//         item_amount,
//         items,
//         title,
//         note,
//         success_url,
//         failure_url
//       } = req.body;
//       const [name , amount , quantity] = items;
// //   console.log("name",name.name);
//       const response = await axios.post(
//         'https://api.nomod.com/v1/links',
//         {
//           currency,
//           items: [
//             {
//               name: name.name,
//               amount: name.amount,
//               quantity: items.quantity
//             }
//           ],
//           title,
//           note,
//           discount_percentage: 0,
//           shipping_address_required: false,
//           allow_tip: false,
//           custom_fields: [],
//           success_url,
//           failure_url
//         },
//         {
//           headers: {
//             'X-API-KEY': NOMOD_API_KEY,
//             'Content-Type': 'application/json'
//           }
//         }
//       );
 
//       res.status(200).json(response.data);
//     } catch (error) {
//       console.error('Error creating payment:', error.response?.data || error.message);
//       res.status(500).json({
//         error: 'Failed to create payment',
//         details: error.response?.data || error.message
//       });
//     }
//   });
 
 
//   // Get payment status
//   app.get('/api/payment/:paymentId', async (req, res) => {
//     try {
//       const { paymentId } = req.params;
     
//       const response = await axios.get(
//         `${NOMOD_API_URL}/payments/${paymentId}`,
//         {
//           headers: {
//             'Authorization': `Bearer ${NOMOD_API_KEY}`,
//             'Content-Type': 'application/json'
//           }
//         }
//       );
     
//       res.status(200).json(response.data);
//     } catch (error) {
//       console.error('Error fetching payment:', error.response?.data || error.message);
//       res.status(500).json({
//         error: 'Failed to fetch payment',
//         details: error.response?.data || error.message
//       });
//     }
//   });
 
 
// app.post('/send-whatsapp', async (req, res) => {
//     try {
//       const response = await sendToGallabox(req.body);
//     //   console.log("databody",req.body);
//       res.status(200).json(response);
//     } catch (error) {
//       console.error('❌ Backend Error:', error.message);
//       res.status(500).json({ error: error.message });
//     }
//   });
// const cache = new NodeCache();
 
// // 💾 1. Save fieldValues from frontend (assumes frontend sends this once)
// app.post('/send-whatsapp', (req, res) => {
//   try {
//     const { fieldValues } = req.body;
 
//     if (!fieldValues || typeof fieldValues !== 'object') {
//       return res.status(400).json({ error: 'Invalid fieldValues' });
//     }
 
//     // Store in cache with static key
//     cache.set('fieldvaluedata', fieldValues, 3600); // 1 hour TTL
//     res.status(200).json({ success: true, message: 'fieldValues cached' });
//   } catch (error) {
//     console.error('❌ Cache Save Error:', error.message);
//     res.status(500).json({ error: error.message });
//   }
// });
 
 
// app.post('/webhook', async (req, res) => {
//   try {
//     const { event, data } = req.body;
 
//     if (event !== 'Contact.Created' || !data?.phone || !data?.name) {
//       return res.status(400).json({ error: 'Invalid webhook payload' });
//     }
 
//     const name = data.name;
//     const phone = data.phone;
 
//     const fieldValues = cache.get('fieldvaluedata') || {};
 
//     const payload = {
//       name,
//       phone,
//       tags: [ { name: "service1" }, { name: "service2" } ],
//       fieldValues: {
//         gclid: fieldValues.gclid || "",
//         fbclid: fieldValues.fbclid || "",
//         utmcontent: fieldValues.utmcontent || "",
//         utmterm: fieldValues.utmterm || "",
//         utm_campaigns: fieldValues.utm_campaigns || "",
//         utmmedium: fieldValues.utmmedium || "",
//         utmsource: fieldValues.utmsource || "",
//         bookingvalue: fieldValues.bookingvalue || ""
//       }
//     };
 
//     const response = await fetch("https://server.gallabox.com/devapi/contacts/upsert", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//         apiKey: "67aeddb97d38cee0413eaa2e",
//         apiSecret: "7bdf012040904055a226c4dc555f9fae"
//       },
//       body: JSON.stringify(payload)
//     });
 
//     const result = await response.json();
 
//     if (!response.ok) {
//       console.error("❌ Gallabox API Error:", result);
//       return res.status(response.status).json({ error: result });
//     }
 
//     console.log("✅ Gallabox Upsert Success:", result);
//     res.status(200).json({ success: true, result });
//   } catch (error) {
//     console.error('❌ Webhook Error:', error.message);
//     res.status(500).json({ error: error.message });
//   }
// });

// Storing in db logic

app.post('/send-whatsapp', async (req, res) => {
  try {
    const { fieldValues } = req.body;

    if (!fieldValues || typeof fieldValues !== 'object') {
      return res.status(400).json({ error: 'Invalid fieldValues' });
    }

    const identifier = fieldValues.identifier || fieldValues.visitorId;

    if (!identifier) {
      return res.status(400).json({ error: 'Missing unique identifier' });
    }

    // Upsert: insert or update the document
    await GallaboxIdentifier.findOneAndUpdate(
      { identifier },
      {
        identifier,
        gclid: fieldValues.gclid || "",
        fbclid: fieldValues.fbclid || "",
        utmcontent: fieldValues.utmcontent || "",
        utmterm: fieldValues.utmterm || "",
        utm_campaigns: fieldValues.utm_campaigns || "",
        utmmedium: fieldValues.utmmedium || "",
        utmsource: fieldValues.utmsource || "",
        bookingvalue: fieldValues.bookingvalue || "",
      },
      { upsert: true, new: true }
    );

    res.status(200).json({ success: true, message: 'fieldValues saved to DB' });
  } catch (error) {
    console.error('❌ MongoDB Save Error:', error.message);
    res.status(500).json({ error: error.message });
  }
});

app.post('/webhook', async (req, res) => {
  try {
    const { event, data } = req.body;

    if (event !== 'Contact.Created' || !data?.phone || !data?.name) {
      return res.status(400).json({ error: 'Invalid webhook payload' });
    }

    const name = data.name;
    const phone = data.phone;
    const identifier = data?.fieldValues?.identifier || data?.fieldValues?.visitorId;

    if (!identifier) {
      return res.status(400).json({ error: 'Missing identifier in webhook payload' });
    }

    const storedData = await GallaboxIdentifier.findOne({ identifier });

    if (!storedData) {
      return res.status(404).json({ error: 'No fieldValues found for this identifier' });
    }

    const payload = {
      name,
      phone,
      tags: [{ name: "service1" }, { name: "service2" }],
      fieldValues: {
        gclid: storedData.gclid || "",
        fbclid: storedData.fbclid || "",
        utmcontent: storedData.utmcontent || "",
        utmterm: storedData.utmterm || "",
        utm_campaigns: storedData.utm_campaigns || "",
        utmmedium: storedData.utmmedium || "",
        utmsource: storedData.utmsource || "",
        bookingvalue: storedData.bookingvalue || ""
      }
    };

    const response = await fetch("https://server.gallabox.com/devapi/contacts/upsert", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apiKey: "67aeddb97d38cee0413eaa2e",
        apiSecret: "7bdf012040904055a226c4dc555f9fae"
      },
      body: JSON.stringify(payload)
    });

    const result = await response.json();

    if (!response.ok) {
      console.error("❌ Gallabox API Error:", result);
      return res.status(response.status).json({ error: result });
    }

    console.log("✅ Gallabox Upsert Success:", result);
    res.status(200).json({ success: true, result });

  } catch (error) {
    console.error('❌ Webhook Error:', error.message);
    res.status(500).json({ error: error.message });
  }
});
  
// Start the server
const PORT = 5004;
app.listen(PORT, async () =>{
 
    console.log(`Server is running on port ${PORT}`);
    // try {
    //     await User.collection.dropIndex("email_1");
    //     console.log("Dropped email_1 index");
   
    //     await User.init();
    //     console.log("Recreated indexes with sparse: true");
    //   } catch (err) {
    //     console.error("Index error:", err.message);
    //   }
});
 