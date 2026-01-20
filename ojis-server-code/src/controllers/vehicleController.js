import Vehicle from "../models/Vehicle.js";
import multer from "multer";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
dotenv.config();
import { uploadFileToS3 } from '../../s3.js';
import axios from 'axios';





const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
console.log("directory", __dirname);


export const addVehicle = async (req, res) => {
  try {
    const photos = req.body.photos || [];
    const logo = req.body.logo || "";
    const dailyRent = req.body.dailyRent || "";
    const isDiscount = req.body.isDiscount || false;
    const discountValue = req.body.discountValue || '';

    const uploadDir = path.join(__dirname, "../uploads/vehicles");
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }

    const savedPhotoPaths = [];
    let savedLogoPath = "";


    photos.forEach((base64String, index) => {
      if (typeof base64String !== "string" || !base64String.startsWith("data:image")) {
        throw new Error(`Photo at index ${index} is not a valid base64 image string`);
      }

      const matches = base64String.match(/^data:image\/([a-zA-Z]+);base64,(.+)$/);
      const ext = matches[1];
      const data = matches[2];

      const fileName = `vehicle_${Date.now()}_${index}.${ext}`;
      const filePath = path.join(uploadDir, fileName);

      fs.writeFileSync(filePath, Buffer.from(data, "base64"));

      const fullPath = `${process.env.BASE_URL}/uploads/vehicles/${fileName}`;



      savedPhotoPaths.push(fullPath);
    });

    if (typeof logo === "string" && logo.startsWith("data:image")) {
      const matches = logo.match(/^data:image\/([a-zA-Z]+);base64,(.+)$/);
      if (matches) {
        const ext = matches[1];
        const data = matches[2];

        const fileName = `logo_${Date.now()}.${ext}`;
        const filePath = path.join(uploadDir, fileName);

        fs.writeFileSync(filePath, Buffer.from(data, "base64"));

        savedLogoPath = `${process.env.BASE_URL}/uploads/vehicles/${fileName}`;

      }
    }
    let finalDailyRent = dailyRent;

    if (isDiscount && discountValue > 0) {
      finalDailyRent = dailyRent - (dailyRent * discountValue) / 100;
    }

    const vehicle = new Vehicle({
      ...req.body,
      photo: savedPhotoPaths,
      logo: savedLogoPath,
      finalDailyRent: finalDailyRent,
    });

    await vehicle.save();

    res.status(201).json({
      success: true,
      message: "Vehicle saved successfully!",
      data: vehicle,
    });
  } catch (error) {
    console.error("Error saving vehicle:", error);
    res.status(500).json({
      success: false,
      message: "Error saving vehicle",
      error: error.message,
    });
  }
};

// export const addVehicle = async (req, res) => {
//   try {
//     const photos = req.body.photos || [];
//     const logo = req.body.logo || "";
//     const dailyRent = req.body.dailyRent || "";
//     const isDiscount = req.body.isDiscount || false;
//     const discountValue = req.body.discountValue || '';

//     const savedPhotoPaths = [];
//     let savedLogoPath = "";

//     // 🔹 **Upload Photos to S3**
//     for (let [index, base64String] of photos.entries()) {
//       if (typeof base64String !== "string" || !base64String.startsWith("data:image")) {
//         throw new Error(`Photo at index ${index} is not a valid base64 image string`);
//       }

//       const matches = base64String.match(/^data:image\/([a-zA-Z]+);base64,(.+)$/);
//       const ext = matches[1];
//       const data = matches[2];

//       const fileName = `vehicle_${Date.now()}_${index}.${ext}`;
//       const fileBuffer = Buffer.from(data, "base64");

//       const uploadResult = await uploadFileToS3(fileBuffer, `vehicles/${fileName}`, `image/${ext}`);
//       savedPhotoPaths.push(uploadResult.Location); // Get public URL from S3
//     }

//     // 🔹 **Upload Logo to S3**
//     if (typeof logo === "string" && logo.startsWith("data:image")) {
//       const matches = logo.match(/^data:image\/([a-zA-Z]+);base64,(.+)$/);
//       if (matches) {
//         const ext = matches[1];
//         const data = matches[2];

//         const fileName = `logo_${Date.now()}.${ext}`;
//         const fileBuffer = Buffer.from(data, "base64");

//         const uploadResult = await uploadFileToS3(fileBuffer, `vehicles/${fileName}`, `image/${ext}`);
//         savedLogoPath = uploadResult.Location;
//       }
//     }

//     let finalDailyRent = dailyRent;

//     if (isDiscount && discountValue > 0) {
//       finalDailyRent = dailyRent - (dailyRent * discountValue) / 100;
//     }

//     // 🔹 **Save Vehicle in DB**
//     const vehicle = new Vehicle({
//       ...req.body,
//       photo: savedPhotoPaths,
//       logo: savedLogoPath,
//       finalDailyRent: finalDailyRent,
//     });

//     await vehicle.save();

//     res.status(201).json({
//       success: true,
//       message: "Vehicle saved successfully!",
//       data: vehicle,
//     });
//   } catch (error) {
//     console.error("Error saving vehicle:", error);
//     res.status(500).json({
//       success: false,
//       message: "Error saving vehicle",
//       error: error.message,
//     });
//   }
// };


// export const addVehicle = async (req, res) => {
//   try {
//     const photos = req.body.photos || []; 

//     if (photos.length > 0) {
//       photos.forEach((photo, index) => {
//         if (typeof photo !== 'string' || !photo.startsWith('data:image')) {
//           throw new Error(`Photo at index ${index} is not a valid base64 image string`);
//         }
//       });
//     }

//     if (logo.length > 0) {
//       photos.forEach((lo, index) => {
//         if (typeof lo !== 'string' || !lo.startsWith('data:image')) {
//           throw new Error(`Photo at index ${index} is not a valid base64 image string`);
//         }
//       });
//     }

//     // Create new vehicle with base64 photos stored as-is
//     const vehicle = new Vehicle({
//       ...req.body,
//       photo: photos, 
//       logo:logo
//     });

//     await vehicle.save();

//     return res.status(201).json({
//       success: true,
//       message: "Vehicle saved successfully!",
//       data: vehicle,
//     });
//   } catch (error) {
//     console.error("Error saving vehicle:", error);
//     return res.status(500).json({
//       success: false,
//       message: "Error saving vehicle",
//       error: error.message,
//     });
//   }
// };
export const getVehicle = async (req, res) => {
  try {
    const vehicles = await Vehicle.find().sort({ createdAt: -1 }); // Get all Vehicles sorted by latest

    if (vehicles.length === 0) {
      return res.status(404).json({ success: false, message: "No Vehicle found!" });
    }

    res.status(200).json({ success: true, data: vehicles, total: vehicles.length });
  } catch (error) {
    console.error("❌ Error fetching vehicles:", error);
    res.status(500).json({ success: false, message: "Failed to fetch vehicles!", error: error.message });
  }
};

export const getVehicleById = async (req, res) => {
  try {
    const id = req.params.id;
    const vehicle = await Vehicle.findOne({ _id: id });

    if (!vehicle) {
      return res.status(404).json({ success: false, message: "Vehicle not found" });
    }

    res.json({ success: true, data: vehicle });
  } catch (error) {
    console.error("Error fetching vehicle:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// export const updateVehicle = async (req, res) => {
//   try {
//     const vehicleId = req.params.id;
//     let updatedData = req.body;

//     // Find the existing vehicle
//     const existingVehicle = await Vehicle.findById(vehicleId);
//     if (!existingVehicle) {
//       return res.status(404).json({ success: false, message: "Vehicle not found!" });
//     }

//     // Process images: Handle both base64 images and file uploads
//     let newPhotos = [];

//     // If files are uploaded, store file names
//     if (req.files && req.files.length > 0) {
//       newPhotos = req.files.map((file) => file.filename);
//     }

//     // If base64 images are provided, validate and store them
//     if (req.body.photos && Array.isArray(req.body.photos)) {
//       const validBase64Images = req.body.photos.filter(photo =>
//         typeof photo === "string" && photo.startsWith("data:image")
//       );
//       newPhotos.push(...validBase64Images);
//     }

//     // If no new images are provided, retain existing ones
//     updatedData.photo = newPhotos.length > 0 ? newPhotos : existingVehicle.photo;

//     // Ensure features remain an array if provided
//     if (typeof updatedData.features === "string") {
//       updatedData.features = updatedData.features.split(",").map((f) => f.trim());
//     }

//     // Update vehicle
//     const updatedVehicle = await Vehicle.findByIdAndUpdate(
//       vehicleId,
//       { $set: updatedData },
//       { new: true, runValidators: true }
//     );

//     return res.status(200).json({
//       success: true,
//       message: "Vehicle updated successfully!",
//       data: updatedVehicle,
//     });
//   } catch (error) {
//     console.error("❌ Error updating vehicle:", error);
//     return res.status(500).json({
//       success: false,
//       message: "Error updating vehicle",
//       error: error.message,
//     });
//   }
// };

export const updateVehicle = async (req, res) => {
  try {
    const vehicleId = req.params.id;
    let updatedData = req.body;
    const dailyRent = req.body.dailyRent || "";
    const isDiscount = req.body.isDiscount || false;
    const discountValue = req.body.discountValue || '';

    const existingVehicle = await Vehicle.findById(vehicleId);
    if (!existingVehicle) {
      return res.status(404).json({ success: false, message: "Vehicle not found!" });
    }

    const uploadDir = path.join(__dirname, "../uploads/vehicles");
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }

    const newPhotos = [];

    // ✅ Handle base64 photos with full URLs
    if (updatedData.photos && Array.isArray(updatedData.photos)) {
      for (const [index, photo] of updatedData.photos.entries()) {
        if (typeof photo === "string" && photo.startsWith("data:image")) {
          const matches = photo.match(/^data:image\/([a-zA-Z]+);base64,(.+)$/);
          if (!matches) continue;

          const ext = matches[1];
          const data = matches[2];
          const fileName = `vehicle_${Date.now()}_${index}.${ext}`;
          const filePath = path.join(uploadDir, fileName);
          fs.writeFileSync(filePath, Buffer.from(data, "base64"));

          // const fullPath = `${req.protocol}://${req.get("host")}/uploads/vehicles/${fileName}`;
          const fullPath = `${process.env.BASE_URL}/uploads/vehicles/${fileName}`;

          newPhotos.push(fullPath);
        } else if (typeof photo === "string" && photo.startsWith("http")) {
          // Keep existing full URL
          newPhotos.push(photo);
        }
      }
    }

    // ✅ Handle logo update with full URL
    const logo = updatedData.logo || "";
    let logoPath = existingVehicle.logo;

    if (typeof logo === "string") {
      if (logo.startsWith("data:image")) {
        const matches = logo.match(/^data:image\/([a-zA-Z]+);base64,(.+)$/);
        if (matches) {
          const ext = matches[1];
          const data = matches[2];
          const fileName = `logo_${Date.now()}.${ext}`;
          const filePath = path.join(uploadDir, fileName);
          fs.writeFileSync(filePath, Buffer.from(data, "base64"));

          // logoPath = `${req.protocol}://${req.get("host")}/uploads/vehicles/${fileName}`;
          logoPath = `${process.env.BASE_URL}/uploads/vehicles/${fileName}`;

        }
      } else if (logo.startsWith("http")) {
        // Keep existing full URL
        logoPath = logo;
      }
    }

    // ✅ Ensure features is always an array
    if (typeof updatedData.features === "string") {
      updatedData.features = updatedData.features.split(",").map((f) => f.trim());
    }
      let finalDailyRent = dailyRent;

    if (isDiscount && discountValue > 0) {
      finalDailyRent = dailyRent - (dailyRent * discountValue) / 100;
    }
    updatedData.finalDailyRent = finalDailyRent;

    updatedData.photo = newPhotos.length > 0 ? newPhotos : existingVehicle.photo;
    updatedData.logo = logoPath;

    const updatedVehicle = await Vehicle.findByIdAndUpdate(
      vehicleId,
      { $set: updatedData },
      { new: true, runValidators: true }
    );

    return res.status(200).json({
      success: true,
      message: "Vehicle updated successfully!",
      data: updatedVehicle,
    });
  } catch (error) {
    console.error("❌ Error updating vehicle:", error);
    return res.status(500).json({
      success: false,
      message: "Error updating vehicle",
      error: error.message,
    });
  }
};




export const deleteVehicle = async (req, res) => {
  try {
    const { id } = req.params;

    // Find and delete the vehicle
    const deletedVehicle = await Vehicle.findByIdAndDelete(id);

    if (!deletedVehicle) {
      return res.status(404).json({
        success: false,
        message: "Vehicle not found",
      });
    }

    res.json({
      success: true,
      message: "Vehicle deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error deleting vehicle",
      error: error.message,
    });
  }
};
export const getPopularVehicles = async (req, res) => {
  try {
    const vehicles = await Vehicle.find({ isPopular: true }).sort({ createdAt: -1 }); // Filter by isPopular = true

    if (!vehicles.length) {
      return res.status(404).json({ success: false, message: "No popular vehicles found!" });
    }

    res.status(200).json({ success: true, data: vehicles });
  } catch (error) {
    console.error("❌ Error fetching popular vehicles:", error);
    res.status(500).json({ success: false, message: "Failed to fetch popular vehicles!", error: error.message });
  }
};
export const getDiscountedVehicles = async (req, res) => {
  try {
    const vehicles = await Vehicle.find({ isDiscount: true }).sort({ createdAt: -1 }); // Filter by isDiscount = true

    if (!vehicles.length) {
      return res.status(404).json({ success: false, message: "No discount vehicles found!" });
    }

    res.status(200).json({ success: true, data: vehicles });
  } catch (error) {
    console.error("❌ Error fetching discount vehicles:", error);
    res.status(500).json({ success: false, message: "Failed to fetch discount vehicles!", error: error.message });
  }
};
export const publishvehicle = async (req, res) => {
  const { id } = req.params;
  const { isPublished } = req.body;

  try {
    await Vehicle.findByIdAndUpdate(id, { isPublished: isPublished });
    res.json({ success: true, message: "Publish status updated." });
  } catch (error) {
    console.error("Error updating publish status:", error);
    res.status(500).json({ success: false, message: "Server error." });
  }
};




// 🗂️ **Download Image from URL and Upload to S3**
const downloadAndUploadImage = async (imageUrl, folderName) => {
  try {
    // 🔄 Download the image
    const response = await axios.get(imageUrl, { responseType: "arraybuffer" });

    // 🖼️ Generate a new file name and upload to S3
    const ext = imageUrl.split('.').pop(); // Get the extension from URL
    const fileName = `${folderName}_${Date.now()}.${ext}`;
    const fileBuffer = Buffer.from(response.data);

    // 🚀 Upload to S3
    const uploadResult = await uploadFileToS3(fileBuffer, `vehicles/${fileName}`, `image/${ext}`);
    return uploadResult.Location;
  } catch (error) {
    console.error("❌ Error downloading and uploading image:", error.message);
    return null;
  }
};

// export const updateVehicle = async (req, res) => {
//   try {
//     const vehicleId = req.params.id;
//     let updatedData = req.body;
//     const dailyRent = req.body.dailyRent || "";
//     const isDiscount = req.body.isDiscount || false;
//     const discountValue = req.body.discountValue || '';

//     // 🔍 **Find Existing Vehicle**
//     const existingVehicle = await Vehicle.findById(vehicleId);
//     if (!existingVehicle) {
//       return res.status(404).json({ success: false, message: "Vehicle not found!" });
//     }

//     // 🔄 **Upload Photos to S3**
//     const photos = updatedData.photos || [];
//     const newPhotos = [];

//     for (let [index, photo] of photos.entries()) {
//       if (typeof photo === "string" && photo.startsWith("data:image")) {
//         // Handle base64 images
//         const matches = photo.match(/^data:image\/([a-zA-Z]+);base64,(.+)$/);
//         if (!matches) continue;

//         const ext = matches[1];
//         const data = matches[2];
//         const fileName = `vehicle_${Date.now()}_${index}.${ext}`;
//         const fileBuffer = Buffer.from(data, "base64");

//         const uploadResult = await uploadFileToS3(fileBuffer, `vehicles/${fileName}`, `image/${ext}`);
//         newPhotos.push(uploadResult.Location); // Get public URL from S3
//       } else if (typeof photo === "string" && photo.startsWith("http")) {
//         // 🖼️ **External URL — Download and re-upload to your S3**
//         const s3Url = await downloadAndUploadImage(photo, "vehicle");
//         if (s3Url) newPhotos.push(s3Url);
//       }
//     }

//     // 🔄 **Upload Logo to S3**
//     const logo = updatedData.logo || "";
//     let updatedLogoPath = existingVehicle.logo;

//     if (typeof logo === "string" && logo.startsWith("data:image")) {
//       // Handle base64 logo
//       const matches = logo.match(/^data:image\/([a-zA-Z]+);base64,(.+)$/);
//       if (matches) {
//         const ext = matches[1];
//         const data = matches[2];
//         const fileName = `logo_${Date.now()}.${ext}`;
//         const fileBuffer = Buffer.from(data, "base64");

//         const uploadResult = await uploadFileToS3(fileBuffer, `vehicles/${fileName}`, `image/${ext}`);
//         updatedLogoPath = uploadResult.Location;
//       }
//     } else if (typeof logo === "string" && logo.startsWith("http")) {
//       // 🖼️ **External URL — Download and re-upload to your S3**
//       const s3Url = await downloadAndUploadImage(logo, "logo");
//       if (s3Url) updatedLogoPath = s3Url;
//     }

//     // 🔄 **Ensure features is always an array**
//     if (typeof updatedData.features === "string") {
//       updatedData.features = updatedData.features.split(",").map((f) => f.trim());
//     }

//     let finalDailyRent = dailyRent;

//     if (isDiscount && discountValue > 0) {
//       finalDailyRent = dailyRent - (dailyRent * discountValue) / 100;
//     }

//     // 🔄 **Update Data**
//     updatedData.photo = newPhotos.length > 0 ? newPhotos : existingVehicle.photo;
//     updatedData.logo = updatedLogoPath;
//     updatedData.finalDailyRent = finalDailyRent;


//     const updatedVehicle = await Vehicle.findByIdAndUpdate(
//       vehicleId,
//       { $set: updatedData },
//       { new: true, runValidators: true }
//     );

//     // 🔄 **Response**
//     return res.status(200).json({
//       success: true,
//       message: "Vehicle updated successfully!",
//       data: updatedVehicle,
//     });
//   } catch (error) {
//     console.error("❌ Error updating vehicle:", error);
//     return res.status(500).json({
//       success: false,
//       message: "Error updating vehicle",
//       error: error.message,
//     });
//   }
// };

export const getVehicleByTitle = async (req, res) => {
  try {
    const {vehicleName} = req.params;
    console.log("vehicleName",vehicleName);
    const vehicle = await Vehicle.findOne({ vehicleName: {$regex: new RegExp(`^${vehicleName.replace(/[-\s]/g, "[-\\s]")}$`, 'i')} });

    if (!vehicle) {
      return res.status(404).json({ success: false, message: "Vehicle not found" });
    }

    res.json({ success: true, data: vehicle });
  } catch (error) {
    console.error("Error fetching vehicle:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};
