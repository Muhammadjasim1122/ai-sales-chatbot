import express from "express";
import { addVehicle , getVehicle , getVehicleById , updateVehicle ,deleteVehicle ,getPopularVehicles ,getDiscountedVehicles ,publishvehicle ,getVehicleByTitle} from "../controllers/vehicleController.js";
import multer from "multer";


const router = express.Router();
const upload = multer({ dest: "upoadvehicles/" });

router.post("/addvehicle", upload.array("photo", 10), addVehicle); 

router.get("/getvehicles", getVehicle); 
router.get("/getvehicleByPlate/:id", getVehicleById); 
router.get("/getVehicleByTitle/:vehicleName", getVehicleByTitle); 
router.post("/updatevehicle/:id", upload.array("photo", 10), updateVehicle);
router.post("/deletevehicle/:id", deleteVehicle);
router.post("/publishvehicle/:id", publishvehicle);



export default router;
