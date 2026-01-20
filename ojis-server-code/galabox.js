// // import axios from 'axios';

// // // const sendToGallabox = async (data) => {
// // //   // Destructure the actual keys from your frontend payload
// // //   const {
// // //     name,
// // //     phone,
// // //     customParams
// // //   } = data;

// // //   const apiKey = "67aeddb97d38cee0413eaa2e";
// // //   const apiSecret = "7bdf012040904055a226c4dc555f9fae";
// // //   const url = "https://server.gallabox.com/devapi/contacts/upsert";

// // //   const payload = {
// // //     name,
// // //     phone,
// // //     customParams: {
// // //       gclid: customParams.gclid,
// // //       fbclid: customParams.fbclid,
// // //       "utm-content": customParams["utm-content"],
// // //       "utm-term": customParams["utm-term"],
// // //       "utm-campaign": customParams["utm-campaign"],
// // //       "utm-medium": customParams["utm-medium"],
// // //       "utm-source": customParams["utm-source"],
// // //       "booking-value": customParams["booking-value"]
// // //     }
// // //   };
  

// // //   try {
// // //     const response = await axios.post(url, payload, {
// // //       headers: {
// // //         "Content-Type": "application/json",
// // //         apiKey,
// // //         apiSecret
// // //       }
// // //     });

// // //     console.log("✅ Contact saved to Gallabox:", response.data);
// // //     return response.data;
// // //   } catch (error) {
// // //     console.error("❌ Gallabox Contact API Error:", error.response?.data || error.message);
// // //     throw error;
// // //   }
// // // };

// // // export default sendToGallabox;

// // // const sendToGallabox = async (data) => {
// // //   const {
// // //     name,
// // //     phone,
// // //     email = [],
// // //     contactOwnerId = "",
// // //     tags = [],
// // //     customParams = {}
// // //   } = data;

// // //   const apiKey = "67aeddb97d38cee0413eaa2e";
// // //   const apiSecret = "7bdf012040904055a226c4dc555f9fae";
// // //   const url = "https://server.gallabox.com/devapi/contacts/upsert";

// // //   const formattedTags = tags.map((tag) => ({ name: tag }));

// // //   const payload = {
// // //     // name,
// // //     // email,
// // //     // phone: Array.isArray(phone) ? phone : [phone],
// // //     // tags: formattedTags,
// // //     // fieldValues: {
// // //     //   gclid: customParams.gclid || "",
// // //     //   fbclid: customParams.fbclid || "",
// // //     //   utmcontent: customParams.utmcontent || "",
// // //     //   utmterm: customParams.utmterm || "",
// // //     //   utm_campaigns: customParams.utm_campaigns || "",
// // //     //   utmmedium: customParams.utmmedium || "",
// // //     //   utmsource: customParams.utmsource || "",
// // //     //   bookingvalue: customParams.bookingvalue || ""
// // //     // }
// // //     "name": "Rameez Sultan",
// // //   "phone": ["+923233528228"],
// // //   "email": ["ali@example.com"],
// // //   "tags": [{"name": "service1"}, {"name": "service2"}],
// // //   "fieldValues": {
// // //     "gclid": "1234abc",
// // //     "fbclid": "fb5678",
// // //     "utmcontent": "ad1",
// // //     "utmterm": "property",
// // //     "utm_campaigns": "spring-sale",
// // //     "utmmedium": "email",
// // //     "utmsource": "google",
// // //     "bookingvalue": "500000"
// // //   }
// // //   };

// // //   try {
// // //     const response = await axios.post(url, payload, {
// // //       headers: {
// // //         "Content-Type": "application/json",
// // //         apiKey,
// // //         apiSecret,
// // //         Cookie: "connect.sid=s%3AEVioaNOB9hbw8DpM3iWyMEemGWyTmrEr.QGNcP4k1eZ%2BvMbw7LiRCR8ZSBCtcH%2Fi%2FKnH55IzZEZU" // Optional: Only if Postman uses it
// // //       }
// // //     });

// // //     console.log("✅ Gallabox Response:", response.data);
// // //     return response.data;
// // //   } catch (error) {
// // //     if (error.response) {
// // //       console.error("❌ Gallabox API Error Response:", {
// // //         status: error.response.status,
// // //         headers: error.response.headers,
// // //         data: error.response.data
// // //       });
// // //     } else {
// // //       console.error("❌ Network or Unknown Error:", error.message);
// // //     }
// // //     throw error;
// // //   }
// // // };

// // // --------------------------------------------------------------------------
// // const sendToGallabox = async (data) => {
// //     const {
// //     name,
// //     phone,
// //     email = [],
// //     contactOwnerId = "",
// //     tags = [],
// //     fieldValues = {}
// //   } = data;
// //   // console.log("customParams",fieldValues);
// //   const url = "https://server.gallabox.com/devapi/contacts/upsert";

// //   // const payload = {
// //   //  "name": 'Test55',
// //   //  "phone": Array.isArray(phone) ? phone : [phone],
// //   //  "email": ['faizan@example.com'],
// //   // "tags": [{"name": "service1"}, {"name": "service2"}],
// //   // "fieldValues": {
// //   //   "gclid": "1234abc",
// //   //   "fbclid": "fb5678",
// //   //   "utmcontent": "ad1",
// //   //   "utmterm": "property",
// //   //   "utm_campaigns": "spring-sale",
// //   //   "utmmedium": "email",
// //   //   "utmsource": "google",
// //   //   "bookingvalue": "500000"
// //   // }

// //   // };

// // //   const payload = {
// // //   name: 'test',
// // //   phone: Array.isArray(phone) ? phone : [phone],

// // //   tags: [{ name: "service1" }, { name: "service2" }], // should already be in format: [{ name: "tag1" }, { name: "tag2" }]
// // //   fieldValues: {
// // //     gclid: fieldValues.gclid || "",
// // //     fbclid: fieldValues.fbclid || "",
// // //     utmcontent: fieldValues.utmcontent || "",
// // //     utmterm: fieldValues.utmterm || "",
// // //     utm_campaigns: fieldValues.utm_campaigns || "",
// // //     utmmedium: fieldValues.utmmedium || "",
// // //     utmsource: fieldValues.utmsource || "",
// // //     bookingvalue: fieldValues.bookingvalue || ""
// // //   }
// // // };

// // const payload = {
// //   name: name,
// //   phone: Array.isArray(phone) ? phone : [phone],
// //   tags: tags,
// //   fieldValues: {
// //     gclid: fieldValues.gclid || "",
// //     fbclid: fieldValues.fbclid || "",
// //     utmcontent: fieldValues.utmcontent || "",
// //     utmterm: fieldValues.utmterm || "",
// //     utm_campaigns: fieldValues.utm_campaigns || "",
// //     utmmedium: fieldValues.utmmedium || "",
// //     utmsource: fieldValues.utmsource || "",
// //     bookingvalue: fieldValues.bookingvalue || ""
// //   }
// // };


// //   const headers = {
// //     "Content-Type": "application/json",
// //     apiKey: "67aeddb97d38cee0413eaa2e",
// //     apiSecret: "7bdf012040904055a226c4dc555f9fae"
// //   };

// //   // console.log("headers",headers);
// //   // console.log("payload",payload);

// //   try {
// //     const response = await fetch(url, {
// //       method: "POST",
// //       headers,
// //       body: JSON.stringify(payload)
// //     }
  
// //   );


// //     const result = await response.json();

// //     if (!response.ok) {
// //       console.error("❌ Gallabox API Error:", {
// //         status: response.status,
// //         statusText: response.statusText,
// //         body: result
// //       });
// //     } else {
// //       // console.log("✅ Gallabox Response:", result);
// //     }
// //     // console.log("✅ Gallabox Response:", result);
// //     // return result;
// //   } catch (error) {
// //     console.error("❌ Network or Unexpected Error:", error.message || error);
// //     throw error;
// //   }
// // };

// // export default sendToGallabox;
 
// // =====================================================================================
import axios from 'axios';
const sendToGallabox = async (data) => {
    const {
    name,
    phone,
    email = [],
    contactOwnerId = "",
    tags = [],
    fieldValues = {}
  } = data;
  // console.log("customParams",fieldValues);
  const url = "https://server.gallabox.com/devapi/contacts/upsert";

  // const payload = {
  //  "name": 'Test',
  //  "phone": Array.isArray(phone) ? phone : [phone],
  //  "email": ['faizan@example.com'],
  // "tags": [{"name": "service1"}, {"name": "service2"}],
  // "fieldValues": {
  //   "gclid": "1234abc",
  //   "fbclid": "fb5678",
  //   "utmcontent": "ad1",
  //   "utmterm": "property",
  //   "utm_campaigns": "spring-sale",
  //   "utmmedium": "email",
  //   "utmsource": "google",
  //   "bookingvalue": "500000"
  // }

  // };

  const payload = {
  name: '',
  phone: '',

  tags: [{ name: "service1" }, { name: "service2" }], // should already be in format: [{ name: "tag1" }, { name: "tag2" }]
  fieldValues: {
    gclid: fieldValues.gclid || "",
    fbclid: fieldValues.fbclid || "",
    utmcontent: fieldValues.utmcontent || "",
    utmterm: fieldValues.utmterm || "",
    utm_campaigns: fieldValues.utm_campaigns || "",
    utmmedium: fieldValues.utmmedium || "",
    utmsource: fieldValues.utmsource || "",
    bookingvalue: fieldValues.bookingvalue || ""
  }
};

  const headers = {
    "Content-Type": "application/json",
    apiKey: "67aeddb97d38cee0413eaa2e",
    apiSecret: "7bdf012040904055a226c4dc555f9fae"
  };

  // console.log("headers",headers);
  // console.log("payload",payload);

  try {
        // console.log("📤 Sending Payload to Gallabox:", JSON.stringify(payload, null, 2));
    const response = await fetch(url, {
      method: "POST",
      headers,
      body: JSON.stringify(payload)
    }
  
  );


    const result = await response.json();

    if (!response.ok) {
      console.error("❌ Gallabox API Error:", {
        status: response.status,
        statusText: response.statusText,
        body: result
      });
    } else {
      console.log("✅ Gallabox Response:", result);
    }
    // console.log("✅ Gallabox Response:", result);
    // return result;
  } catch (error) {
    console.error("❌ Network or Unexpected Error:", error.message || error);
    throw error;
  }
};

export default sendToGallabox;


// // -----------------------------------------------------------------------------------------

// import axios from 'axios';

// const apiKey = "67aeddb97d38cee0413eaa2e";
// const apiSecret = "7bdf012040904055a226c4dc555f9fae";
// const accountId = "66e3f05033e71154d5fdd76c"; 

// // 1. Get contact by ID
// const getContactById = async (contactId) => {
//   const url = `https://server.gallabox.com/devapi/accounts/${accountId}/contacts/${contactId}`;
  
//   const headers = {
//     "Content-Type": "application/json",
//     apiKey,
//     apiSecret,
//   };

//   try {
//     const res = await axios.get(url, { headers });
//     return res.data;
//   } catch (err) {
//     console.error("❌ Failed to fetch contact:", err?.response?.data || err.message);
//     throw err;
//   }
// };

// // 2. Upsert contact with tracking info
// const upsertContactWithTracking = async (contactId, fieldValues = {}, tags = []) => {
//   const contact = await getContactById(contactId);
//   const name = contact?.name || "Unknown";
//   const phoneRaw = contact?.phone;

//   if (!phoneRaw || !Array.isArray(phoneRaw) || phoneRaw.length === 0) {
//     throw new Error("Phone number missing in contact data");
//   }

//   const phone = phoneRaw.map(p => {
//     if (p.startsWith("+")) return p;
//     return `+${p}`;
//   });

//   const payload = {
//     name,
//     phone,
//     tags: tags.map(t => ({ name: t })),
//     fieldValues: {
//       gclid: fieldValues.gclid || "",
//       fbclid: fieldValues.fbclid || "",
//       utmcontent: fieldValues.utmcontent || "",
//       utmterm: fieldValues.utmterm || "",
//       utm_campaigns: fieldValues.utm_campaigns || "",
//       utmmedium: fieldValues.utmmedium || "",
//       utmsource: fieldValues.utmsource || "",
//       bookingvalue: fieldValues.bookingvalue || ""
//     }
//   };

//   const headers = {
//     "Content-Type": "application/json",
//     apiKey,
//     apiSecret
//   };

//   try {
//     const response = await axios.post("https://server.gallabox.com/devapi/contacts/upsert", payload, { headers });
//     console.log("✅ Upserted Contact:", response.data);
//     return response.data;
//   } catch (error) {
//     console.error("❌ Failed to upsert contact:", error?.response?.data || error.message);
//     throw error;
//   }
// };


// export default upsertContactWithTracking;
