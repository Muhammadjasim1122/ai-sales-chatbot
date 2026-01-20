import Brand from "../models/Brand.js";
import Vehicle from "../models/Vehicle.js";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
dotenv.config();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// export const addBrand = async (req, res) => {
//     try {
//       const { title, description, image, link } = req.body;
  
//       // 🔹 Validate required fields
//       if (!title || !image) {
//         return res.status(400).json({
//           success: false,
//           message: "Title and image are required!",
//         });
//       }
  
//       // Create a new Brand
//       const newBrand = new Brand({
//         title,
//         description,
//         image,
//         link,
//       });
  
//       const savedBrand = await newBrand.save();
  
//       res.status(200).json({
//         success: true,
//         message: "Brand created successfully!",
//         data: savedBrand,
//       });
//     } catch (error) {
//       console.error("❌ Error saving Brand:", error);
//       res.status(500).json({
//         success: false,
//         message: "Failed to save Brand!",
//         error: error.message,
//       });
//     }
//   };

export const addBrand = async (req, res) => {
    try {
      const { title, description, image, link } = req.body;
  
      if (!title || !image) {
        return res.status(400).json({
          success: false,
          message: "Title and image are required!",
        });
      }
  
      const uploadDir = path.join(__dirname, "../uploads/brands");
      if (!fs.existsSync(uploadDir)) {
        fs.mkdirSync(uploadDir, { recursive: true });
      }
  
      let savedImagePath = "";
  
      if (typeof image === "string" && image.startsWith("data:image")) {
        const matches = image.match(/^data:image\/([a-zA-Z]+);base64,(.+)$/);
        if (matches) {
          const ext = matches[1];
          const data = matches[2];
  
          const fileName = `brand_${Date.now()}.${ext}`;
          const filePath = path.join(uploadDir, fileName);
  
          fs.writeFileSync(filePath, Buffer.from(data, "base64"));
  
          savedImagePath = `${process.env.BASE_URL}/uploads/brands/${fileName}`;
        }
      }
  
      const newBrand = new Brand({
        title,
        description,
        image: savedImagePath,
        link,
      });
  
      const savedBrand = await newBrand.save();
  
      res.status(200).json({
        success: true,
        message: "Brand created successfully!",
        data: savedBrand,
      });
    } catch (error) {
      console.error("❌ Error saving Brand:", error);
      res.status(500).json({
        success: false,
        message: "Failed to save Brand!",
        error: error.message,
      });
    }
  };
export const getBrands = async (req, res) => {
    try {
        const Brands = await Brand.find().sort({ createdAt: -1 }); // Get all Brands sorted by latest

        if (Brands.length === 0) {
            return res.status(404).json({ success: false, message: "No Brands found!" });
        }

        res.status(200).json({ success: true, data: Brands ,total:Brands.length});
    } catch (error) {
        console.error("❌ Error fetching Brands:", error);
        res.status(500).json({ success: false, message: "Failed to fetch Brands!", error: error.message });
    }
};
// export const updateBrand = async (req, res) => {
//     try {
//         const { id, ...updateData } = req.body; // Extract `id` and update data from the request body

//         // Find and update the Brand by ID
//         const updatedBrand = await Brand.findByIdAndUpdate(id, updateData, { new: true });

//         if (!updatedBrand) {
//             return res.status(404).json({ success: false, message: "Brand not found!" });
//         }

//         res.status(200).json({ success: true, message: "Brand updated successfully!", data: updatedBrand });
//     } catch (error) {
//         console.error("❌ Error updating Brand:", error);
//         res.status(500).json({ success: false, message: "Failed to update Brand!", error: error.message });
//     }
// };

export const updateBrand = async (req, res) => {
    try {
      const { id, image, ...rest } = req.body;
  
      if (!id) {
        return res.status(400).json({
          success: false,
          message: "Brand ID is required!",
        });
      }
  
      let updatedImagePath = image;
  
      const uploadDir = path.join(__dirname, "../uploads/brands");
      if (!fs.existsSync(uploadDir)) {
        fs.mkdirSync(uploadDir, { recursive: true });
      }
  
      if (typeof image === "string" && image.startsWith("data:image")) {
        const matches = image.match(/^data:image\/([a-zA-Z]+);base64,(.+)$/);
        if (matches) {
          const ext = matches[1];
          const data = matches[2];
  
          const fileName = `brand_${Date.now()}.${ext}`;
          const filePath = path.join(uploadDir, fileName);
  
          fs.writeFileSync(filePath, Buffer.from(data, "base64"));
  
          updatedImagePath = `${process.env.BASE_URL}/uploads/brands/${fileName}`;
        }
      }
  
      const updatedBrand = await Brand.findByIdAndUpdate(
        id,
        { ...rest, image: updatedImagePath },
        { new: true }
      );
  
      if (!updatedBrand) {
        return res.status(404).json({
          success: false,
          message: "Brand not found!",
        });
      }
  
      res.status(200).json({
        success: true,
        message: "Brand updated successfully!",
        data: updatedBrand,
      });
    } catch (error) {
      console.error("❌ Error updating Brand:", error);
      res.status(500).json({
        success: false,
        message: "Failed to update Brand!",
        error: error.message,
      });
    }
  };
  
export const deleteBrand = async (req, res) => {
    try {
      const { id } = req.body;
  
      // Check if Brand exists
      const brand = await Brand.findById(id);
      if (!brand) {
        return res.status(404).json({ success: false, message: "Brand not found!" });
      }
  
      await Brand.findByIdAndDelete(id);
      res.json({ success: true, message: "Brand deleted successfully!" });
    } catch (error) {
      console.error("❌ Error deleting Brand:", error);
      res.status(500).json({ success: false, message: "Server error!" });
    }
  };




  export const getVehiclesByBrand = async (req, res) => {
    try {
      const { brandTitle } = req.body;
  
      if (!brandTitle) {
        return res.status(400).json({ success: false, message: "Brand title is required!" });
      }
  
      const vehicles = await Vehicle.find({ make: brandTitle , isPublished:true});
  
      if (!vehicles || vehicles.length === 0) {
        return res.status(404).json({ success: false, message: "No vehicles found for this brand" });
      }
  
      return res.status(200).json({
        success: true,
        message: "Vehicles fetched successfully",
        data: vehicles,
      });
    } catch (error) {
      console.error("❌ Error fetching vehicles:", error);
      return res.status(500).json({
        success: false,
        message: "Error fetching vehicles",
        error: error.message,
      });
    }
  };
  export const getVehiclesByCategory = async (req, res) => {
    try {
      const { categoryTitle } = req.body;
      console.log("categoryTitle",categoryTitle);
  
      if (!categoryTitle) {
        return res.status(400).json({ success: false, message: "Category title is required!" });
      }
  
      // const vehicles = await Vehicle.find({ category: categoryTitle , isPublished:true});
      const vehicles = await Vehicle.find({ category: {$regex: new RegExp(`^${categoryTitle.replace(/[-\s]/g, "[-\\s]")}$`, 'i')} ,isPublished:true });
      
  
      if (!vehicles || vehicles.length === 0) {
        return res.status(404).json({ success: false, message: "No vehicles found for this category" });
      }
  
      return res.status(200).json({
        success: true,
        message: "Vehicles fetched successfully",
        data: vehicles,
      });
    } catch (error) {
      console.error("❌ Error fetching vehicles:", error);
      return res.status(500).json({
        success: false,
        message: "Error fetching vehicles",
        error: error.message,
      });
    }
  };
  


