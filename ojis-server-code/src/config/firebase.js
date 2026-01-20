// import admin from "firebase-admin";
// import dotenv from "dotenv";
// import fs from "fs";

// dotenv.config();

// const serviceAccount = JSON.parse(fs.readFileSync("./serviceAccountKey.json", "utf8"));

// admin.initializeApp({
//     credential: admin.credential.cert(serviceAccount),
//     databaseURL: process.env.FIREBASE_DB_URL, 
// });

// const db = admin.database();

// export default db;


import admin from "firebase-admin";
import dotenv from "dotenv";
import fs from "fs";

dotenv.config();

// Check if Firebase is already initialized
if (!admin.apps.length) {
    const serviceAccount = JSON.parse(fs.readFileSync("./serviceAccountKey.json", "utf8"));
    admin.initializeApp({
        credential: admin.credential.cert(serviceAccount),
        databaseURL: process.env.FIREBASE_DB_URL,
    });
}

const db = admin.database();

db.ref(".info/connected").on("value", (snapshot) => {
    if (snapshot.val() === true) {
        console.log("✅ Firebase Connected");
    } else {
        console.log("❌ Firebase Disconnected");
    }
});

export default db;

