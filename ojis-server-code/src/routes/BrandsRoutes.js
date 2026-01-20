import express from "express";
import { addBrand,getBrands,updateBrand,deleteBrand ,getVehiclesByBrand ,getVehiclesByCategory} from "../controllers/BrandController.js";

const router = express.Router();


router.post("/addbrand", addBrand); 
router.get("/getbrands", getBrands);
router.post("/updatebrand/:id", updateBrand);
router.post("/deletebrand", deleteBrand);
router.post("/getVehiclesByBrand", getVehiclesByBrand);
router.post("/getVehiclesByCategory", getVehiclesByCategory);


export default router;
