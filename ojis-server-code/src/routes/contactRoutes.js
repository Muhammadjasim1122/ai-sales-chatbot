import express from "express";
import { addContact , getContact} from "../controllers/ContactController.js";

const router = express.Router();

// Route to add contact
router.post("/addcontact", addContact);
router.get("/getlatestcontact", getContact);

export default router;
