import Article from "../models/Article.js";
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


const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploadvehicles/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({ storage });

// export const addArticle = async (req, res) => {
//   try {
//     const { title, author, bannerImage, publishedDate, content } = req.body;

//     const newArticle = new Article({
//       title,
//       author,
//       bannerImage,
//       publishedDate,
//       content,
//     });

//     await newArticle.save();

//     res.status(201).json({
//       success: true,
//       message: "Article saved successfully!",
//       data: newArticle,
//     });
//   } catch (error) {
//     console.error("Error saving article:", error);
//     res.status(500).json({
//       success: false,
//       message: "Error saving article",
//       error: error.message,
//     });
//   }
// };
// Update Article Controller

// export const updateArticle = async (req, res) => {
//   try {
//     const { id, title, author, bannerImage, publishedDate, content } = req.body;

//     if (!id) {
//       return res.status(400).json({
//         success: false,
//         message: "Article ID is required",
//       });
//     }

//     // Find the article by ID and update it
//     const updatedArticle = await Article.findByIdAndUpdate(
//       id,
//       {
//         title,
//         author,
//         bannerImage,
//         publishedDate,
//         content,
//       },
//       { new: true }
//     );

//     if (!updatedArticle) {
//       return res.status(404).json({
//         success: false,
//         message: "Article not found",
//       });
//     }

//     res.status(200).json({
//       success: true,
//       message: "Article updated successfully!",
//       data: updatedArticle,
//     });
//   } catch (error) {
//     console.error("Error updating article:", error);
//     res.status(500).json({
//       success: false,
//       message: "Error updating article",
//       error: error.message,
//     });
//   }
// };



// export const updateArticle = async (req, res) => {
//   try {
//     const { id, title, author, bannerImage, publishedDate, content } = req.body;

//     if (!id) {
//       return res.status(400).json({
//         success: false,
//         message: "Article ID is required",
//       });
//     }

//     const existingArticle = await Article.findById(id);
//     if (!existingArticle) {
//       return res.status(404).json({
//         success: false,
//         message: "Article not found",
//       });
//     }

//     const updatedFields = {
//       author,
//       bannerImage,
//       publishedDate,
//       content,
//       updatedAt: new Date(),
//     };

//     // ✅ Update slug only if title is changed
//     if (title && title !== existingArticle.title) {
//       updatedFields.title = title.trim();

//       // Slug generation (same logic as during creation)
//       let rawSlug = title
//         .toLowerCase()
//         .replace(/[^\w\s]/gi, '') // Remove non-word characters
//         .replace(/\s+/g, '-');     // Replace spaces with dashes

//       // Ensure slug is unique
//       let slug = rawSlug;
//       let count = 1;
//       while (await Article.findOne({ slug, _id: { $ne: id } })) {
//         slug = `${rawSlug}-${count++}`;
//       }

//       updatedFields.slug = slug;
//     }

//     const updatedArticle = await Article.findByIdAndUpdate(id, updatedFields, {
//       new: true,
//     });

//     // ✅ Handle bannerImage (same as vehicle logic)
//     let savedBannerImagePath = existingArticle.bannerImage;

//     const uploadDir = path.join(__dirname, "../uploads/vehicles");
//     if (!fs.existsSync(uploadDir)) {
//       fs.mkdirSync(uploadDir, { recursive: true });
//     }

//     if (typeof bannerImage === "string") {
//       if (bannerImage.startsWith("data:image")) {
//         const matches = bannerImage.match(/^data:image\/([a-zA-Z]+);base64,(.+)$/);
//         if (matches) {
//           const ext = matches[1];
//           const data = matches[2];
//           const fileName = `article_banner_${Date.now()}.${ext}`;
//           const filePath = path.join(uploadDir, fileName);
//           fs.writeFileSync(filePath, Buffer.from(data, "base64"));

//           savedBannerImagePath = `${process.env.BASE_URL}/uploads/vehicles/${fileName}`;
//         }
//       } else if (bannerImage.startsWith("http")) {
//         savedBannerImagePath = bannerImage;
//       }
//     }

//     updatedFields.bannerImage = savedBannerImagePath;

//     res.status(200).json({
//       success: true,
//       message: "Article updated successfully!",
//       data: updatedArticle,
//     });
//   } catch (error) {
//     console.error("Error updating article:", error);
//     res.status(500).json({
//       success: false,
//       message: "Error updating article",
//       error: error.message,
//     });
//   }
// };

// export const updateArticle = async (req, res) => {
//   try {
//     const { id, title, author, bannerImage, publishedDate, content, tags } = req.body;

//     if (!id) {
//       return res.status(400).json({
//         success: false,
//         message: "Article ID is required",
//       });
//     }

//     const existingArticle = await Article.findById(id);
//     if (!existingArticle) {
//       return res.status(404).json({
//         success: false,
//         message: "Article not found",
//       });
//     }


//     const updatedFields = {
//       author,
//       publishedDate,
//       content,
//       updatedAt: new Date(),
//     };


//     let savedBannerImagePath = existingArticle.bannerImage;

//     const uploadDir = path.join(__dirname, "../uploads/vehicles");
//     if (!fs.existsSync(uploadDir)) {
//       fs.mkdirSync(uploadDir, { recursive: true });
//     }

//     if (typeof bannerImage === "string") {
//       if (bannerImage.startsWith("data:image")) {
//         const matches = bannerImage.match(/^data:image\/([a-zA-Z]+);base64,(.+)$/);
//         if (matches) {
//           const ext = matches[1];
//           const data = matches[2];
//           const fileName = `article_banner_${Date.now()}.${ext}`;
//           const filePath = path.join(uploadDir, fileName);
//           fs.writeFileSync(filePath, Buffer.from(data, "base64"));

//           savedBannerImagePath = `${process.env.BASE_URL}/uploads/vehicles/${fileName}`;
//         }
//       } else if (bannerImage.startsWith("http")) {
//         savedBannerImagePath = bannerImage;
//       }
//     }

//     updatedFields.bannerImage = savedBannerImagePath;

//     if (title && title !== existingArticle.title) {
//       updatedFields.title = title.trim();

//       let rawSlug = title
//         .toLowerCase()
//         .replace(/[^\w\s]/gi, '')
//         .replace(/\s+/g, '-');

//       let slug = rawSlug;
//       let count = 1;
//       while (await Article.findOne({ slug, _id: { $ne: id } })) {
//         slug = `${rawSlug}-${count++}`;
//       }

//       updatedFields.slug = slug;
//     }


//     const updatedArticle = await Article.findByIdAndUpdate(id, updatedFields, {
//       new: true,
//     });

//     res.status(200).json({
//       success: true,
//       message: "Article updated successfully!",
//       data: updatedArticle,
//     });

//   } catch (error) {
//     console.error("Error updating article:", error);
//     res.status(500).json({
//       success: false,
//       message: "Error updating article",
//       error: error.message,
//     });
//   }
// };

export const updateArticle = async (req, res) => {
  try {
    const { id, title, author, bannerImage, publishedDate, content, tags } = req.body;

    if (!id) {
      return res.status(400).json({
        success: false,
        message: "Article ID is required",
      });
    }

    const existingArticle = await Article.findById(id);
    if (!existingArticle) {
      return res.status(404).json({
        success: false,
        message: "Article not found",
      });
    }

    const updatedFields = {
      author,
      publishedDate,
      content,
      updatedAt: new Date(),
    };

    // ✅ Add tags update if provided
    if (Array.isArray(tags)) {
      updatedFields.tags = tags;
    }

    let savedBannerImagePath = existingArticle.bannerImage;
    const uploadDir = path.join(__dirname, "../uploads/vehicles");
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }

    if (typeof bannerImage === "string") {
      if (bannerImage.startsWith("data:image")) {
        const matches = bannerImage.match(/^data:image\/([a-zA-Z]+);base64,(.+)$/);
        if (matches) {
          const ext = matches[1];
          const data = matches[2];
          const fileName = `article_banner_${Date.now()}.${ext}`;
          const filePath = path.join(uploadDir, fileName);
          fs.writeFileSync(filePath, Buffer.from(data, "base64"));

          savedBannerImagePath = `${process.env.BASE_URL}/uploads/vehicles/${fileName}`;
        }
      } else if (bannerImage.startsWith("http")) {
        savedBannerImagePath = bannerImage;
      }
    }

    updatedFields.bannerImage = savedBannerImagePath;

    if (title && title !== existingArticle.title) {
      updatedFields.title = title.trim();

      let rawSlug = title
        .toLowerCase()
        .replace(/[^\w\s]/gi, '')
        .replace(/\s+/g, '-');

      let slug = rawSlug;
      let count = 1;
      while (await Article.findOne({ slug, _id: { $ne: id } })) {
        slug = `${rawSlug}-${count++}`;
      }

      updatedFields.slug = slug;
    }

    const updatedArticle = await Article.findByIdAndUpdate(id, updatedFields, {
      new: true,
    });

    res.status(200).json({
      success: true,
      message: "Article updated successfully!",
      data: updatedArticle,
    });

  } catch (error) {
    console.error("Error updating article:", error);
    res.status(500).json({
      success: false,
      message: "Error updating article",
      error: error.message,
    });
  }
};



export const addArticle = async (req, res) => {
  try {
    const { title, publishedDate, author, bannerImage, content, tags } = req.body;

    // Manual validation
    if (!title || typeof title !== 'string' || title.trim().length < 3 || title.trim().length > 200) {
      return res.status(400).json({
        success: false,
        message: 'Title is required and must be between 3 and 200 characters',
      });
    }
    if (!Array.isArray(tags)) {
  return res.status(400).json({
    success: false,
    message: 'Tags must be an array of strings',
  });
}
    if (!publishedDate || isNaN(new Date(publishedDate).getTime())) {
      return res.status(400).json({
        success: false,
        message: 'Published date is required and must be a valid date',
      });
    }
    if (!author || typeof author !== 'string' || author.trim().length > 100) {
      return res.status(400).json({
        success: false,
        message: 'Author is required and cannot exceed 100 characters',
      });
    }
    if (!content || typeof content !== 'string' || content.trim().length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Content is required and must be a non-empty string',
      });
    }
    // if (bannerImage && typeof bannerImage !== 'string') {
    //   return res.status(400).json({
    //     success: false,
    //     message: 'Banner image must be a string if provided',
    //   });
    // }

    // Handle bannerImage
    let savedBannerImagePath = "";

    if (typeof bannerImage === "string" && bannerImage.startsWith("data:image")) {
      const matches = bannerImage.match(/^data:image\/([a-zA-Z]+);base64,(.+)$/);
      if (!matches || matches.length !== 3) {
        return res.status(400).json({
          success: false,
          message: "Invalid banner image format",
        });
      }

      const ext = matches[1];
      const data = matches[2];

      const uploadDir = path.join(__dirname, "../uploads/vehicles");
      if (!fs.existsSync(uploadDir)) {
        fs.mkdirSync(uploadDir, { recursive: true });
      }

      const fileName = `article_banner_${Date.now()}.${ext}`;
      const filePath = path.join(uploadDir, fileName);
      fs.writeFileSync(filePath, Buffer.from(data, "base64"));

      savedBannerImagePath = `${process.env.BASE_URL}/uploads/vehicles/${fileName}`;
    }


    // Create new blog instance
    const blog = new Article({
      title: title.trim(),
      publishedDate: new Date(publishedDate),
      author: author.trim(),
      // bannerImage,
      bannerImage: savedBannerImagePath,
      content: content.trim(),
        tags: tags.map(tag => tag.trim()).filter(Boolean), // clean tags
    });

    // Save blog to database
    const savedBlog = await blog.save();

    // Return success response
    res.status(201).json({
      success: true,
      message: 'Blog created successfully',
      blog: savedBlog,
    });
  } catch (error) {
    console.error('Error adding blog:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while creating blog',
      error: error.message,
    });
  }
};

export const getArticle = async (req, res) => {
  try {
    const vehicles = await Article.find().sort({ createdAt: -1 });

    if (vehicles.length === 0) {
      return res.status(404).json({ success: false, message: "No Article found!" });
    }

    res.status(200).json({ success: true, data: vehicles });
  } catch (error) {
    console.error("❌ Error fetching Blog:", error);
    res.status(500).json({ success: false, message: "Failed to fetch Article!", error: error.message });
  }
};
export const deleteArticle = async (req, res) => {
  try {
    const { id } = req.body; // Get the id from the request body

    // Find and delete the article
    const delArticle = await Article.findByIdAndDelete(id);

    if (!delArticle) {
      return res.status(404).json({
        success: false,
        message: "Article not found",
      });
    }

    res.json({
      success: true,
      message: "Article deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error deleting Article",
      error: error.message,
    });
  }
};

export const getArticleById = async (req, res) => {
  try {
    const { id } = req.params; // Ensure you're getting just the ID


    const article = await Article.findById(id);

    if (!article) {
      return res.status(404).json({
        success: false,
        message: "Article not found",
      });
    }

    res.json({
      success: true,
      data: article,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching article",
      error: error.message,
    });
  }
};

export const getArticleBySlug = async (req, res) => {
  try {
    const { slug } = req.params; // Ensure you're getting just the ID


    const article = await Article.findOne({slug});

    if (!article) {
      return res.status(404).json({
        success: false,
        message: "Article not found",
      });
    }

    res.json({
      success: true,
      data: article,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching article",
      error: error.message,
    });
  }
};


