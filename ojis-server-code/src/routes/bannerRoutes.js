import express from "express";
import { addBanner,getBanners,updateBanner,deleteBanner } from "../controllers/BannerController.js";

const router = express.Router();


router.post("/addbanner", addBanner); 
router.get("/getbanners", getBanners);
router.post("/updatebanner", updateBanner);
router.post("/deletebanner", deleteBanner);

export default router;
