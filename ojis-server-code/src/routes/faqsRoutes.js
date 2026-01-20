import express from "express";
import { addFaqs,getFaqs,updateFaqs,deleteFaqs } from "../controllers/FaqsController.js";

const router = express.Router();


router.post("/addfaqs", addFaqs); 
router.get("/getfaqs", getFaqs);
router.post("/updatefaqs", updateFaqs);
router.post("/deletefaqs", deleteFaqs);

export default router;
