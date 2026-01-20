import express from "express";
import { addCategory,getCategorys,updateCategory,deleteCategory } from "../controllers/CategoryController.js";

const router = express.Router();


router.post("/addcategory", addCategory); 
router.get("/getcategories", getCategorys);
router.post("/updatecategory/:id", updateCategory);
router.post("/deletecategory", deleteCategory);


export default router;
