// import express from 'express';
// import axios from 'axios';

// const router = express.Router();

// router.post('/send-booking-whatsapp', async (req, res) => {
//   try {
//     const { user, booking } = req.body;

//     const fullName = `${user.firstName} ${user.lastName}`;
//     const mobile = user.whatsappNumber;

//     // Format dates/times (optional, you can customize formatting)
//     const pickupDateTime = `${booking.pickupDate} | ${booking.startTime}`;
//     const dropoffDateTime = `${booking.dropoffDate} | ${booking.endTime}`;

//     const templateVariables = {
//       variable_1: fullName,
//       variable_2: booking.carModel,
//       variable_3: pickupDateTime,
//       variable_4: dropoffDateTime,
//       variable_5: booking.totalRent,
//       variable_6: booking.vatAmount,
//       variable_7: booking.deliveryFee,
//       variable_8: booking.finalAmount
//     };

//     // Validation
//     for (const [key, value] of Object.entries(templateVariables)) {
//       if (value === null || value === '') {
//         return res.status(400).json({ error: `${key} is empty or null` });
//       }
//     }

//     // Gallabox credentials
//     const apiSecret = '7bdf012040904055a226c4dc555f9fae';
//     const apiKey = '67aeddb97d38cee0413eaa2e';
//     const channelId = '66e930025e9ef7252ccc8a25';
//     const url = 'https://server.gallabox.com/devapi/messages/whatsapp';

//     const payload = {
//       channelId: channelId,
//       channelType: 'whatsapp',
//       recipient: {
//         name: fullName,
//         phone: mobile
//       },
//       whatsapp: {
//         type: 'template',
//         template: {
//           templateName: 'web_booking_alert',
//           bodyValues: templateVariables
//         }
//       }
//     };

//     const gallaboxResponse = await axios.post(url, payload, {
//       headers: {
//         apiSecret,
//         apiKey,
//         'Content-Type': 'application/json'
//       }
//     });

//     return res.status(200).json({
//       message: 'WhatsApp message sent successfully',
//       data: gallaboxResponse.data
//     });

//   } catch (error) {
//     console.error('Gallabox API Error:', error.response?.data || error.message);
//     return res.status(500).json({
//       error: 'Failed to send WhatsApp message',
//       details: error.response?.data || error.message
//     });
//   }
// });

// export default router;



// import express from 'express';
// import axios from 'axios';

// const router = express.Router();

// router.post('/send-booking-whatsapp', async (req, res) => {
//   try {
//     const { user, booking } = req.body;

//     const recipientName = `${user.firstName} ${user.lastName}`;
//     const recipientPhone = user.whatsappNumber;
//     const email = user.email;

//     const pickupDateTime = `${booking.pickupDate} | ${booking.startTime}`;
//     const dropoffDateTime = `${booking.dropoffDate} | ${booking.endTime}`;

//     // This should match the `bodyValues` object structure in your curl
//     const templateVariables = {
//       variable_1: recipientName,
//       variable_2: booking.carModel,
//       variable_3: pickupDateTime,
//       variable_4: dropoffDateTime,
//       variable_5: booking.totalRent,
//       variable_6: booking.vatAmount,
//       variable_7: booking.deliveryFee,
//       variable_8: booking.totalWithVAT,
//       variable_9: email,
//       variable_10:recipientPhone
//     };

//     // Gallabox API configuration
//     const apiSecret = '7bdf012040904055a226c4dc555f9fae';
//     const apiKey = '67aeddb97d38cee0413eaa2e';
//     const channelId = '66e930025e9ef7252ccc8a25';
//     const url = 'https://server.gallabox.com/devapi/messages/whatsapp';

//     const data = {
//       channelId: channelId,
//       channelType: 'whatsapp',
//       recipient: {
//         name: recipientName,
//         // phone: "971562794545",
//         // phone: "923015199835"
//         phone: "923185700801",
//         phone: recipientPhone,
//       },
//       whatsapp: {
//         type: 'template',
//         template: {
//           templateName: 'website_booking_alert', // Use your actual template name
//           bodyValues: templateVariables           // Key-value object
//         }
//       }
//     };
//     console.log(`recipientPhone ${recipientPhone}`)

//     const response = await axios.post(url, data, {
//       headers: {
//         apiSecret,
//         apiKey,
//         'Content-Type': 'application/json'
//       }
//     });

//     res.status(200).json({
//       message: 'WhatsApp message sent successfully',
//       data: response.data
//     });

//   } catch (error) {
//     console.error('Gallabox API Error:', error.response?.data || error.message);
//     res.status(500).json({
//       error: 'Failed to send WhatsApp message',
//       details: error.response?.data || error.message
//     });
//   }
// });

// export default router;


import express from 'express';
import axios from 'axios';

const router = express.Router();

router.post('/send-booking-whatsapp', async (req, res) => {
  try {
    const { user, booking } = req.body;

    // Extracting user & booking details
    const recipientName = `${user.firstName} ${user.lastName}`;
    const recipientPhone = user.whatsappNumber; // Customer's WhatsApp number
    const email = user.email;

    const pickupDateTime = `${booking.pickupDate} | ${booking.startTime}`;
    const dropoffDateTime = `${booking.dropoffDate} | ${booking.endTime}`;

    // WhatsApp Template Variables
    const templateVariables = {
      variable_1: recipientName,
      variable_2: booking.carModel,
      variable_3: pickupDateTime,
      variable_4: dropoffDateTime,
      // variable_5: booking.totalRent,
      // variable_6: booking.vatAmount,
      // variable_7: booking.deliveryFee,
      // variable_8: booking.totalWithVAT,
      variable_5: Math.round(Number(booking.totalRent || 0)),
      variable_6: Math.round(Number(booking.vatAmount || 0)),
      variable_7: Math.round(Number(booking.deliveryFee || 0)),
      variable_8: Math.round(Number(booking.totalWithVAT || 0)),
      variable_9: email,
      variable_10: recipientPhone
    };

    // Gallabox API config
    const apiSecret = '7bdf012040904055a226c4dc555f9fae';
    const apiKey = '67aeddb97d38cee0413eaa2e';
    const channelId = '66e930025e9ef7252ccc8a25';
    const gallaboxUrl = 'https://server.gallabox.com/devapi/messages/whatsapp';

    const headers = {
      apiSecret,
      apiKey,
      'Content-Type': 'application/json'
    };

    const buildPayload = (phone) => ({
      channelId,
      channelType: 'whatsapp',
      recipient: {
        name: recipientName,
        phone
      },
      whatsapp: {
        type: 'template',
        template: {
          templateName: 'website_booking_alert',
          bodyValues: templateVariables
        }
      }
    });

  
    // const ownerPhone = '971562794545'; 
    const ownerPhone = '923233528229'; 


    await Promise.all([
      axios.post(gallaboxUrl, buildPayload(recipientPhone), { headers }),
      axios.post(gallaboxUrl, buildPayload(ownerPhone), { headers })
    ]);

    res.status(200).json({
      message: 'WhatsApp messages sent to both customer and owner successfully'
    });

  } catch (error) {
    console.error('Gallabox API Error:', error.response?.data || error.message);
    res.status(500).json({
      error: 'Failed to send WhatsApp messages',
      details: error.response?.data || error.message
    });
  }
});

export default router;
