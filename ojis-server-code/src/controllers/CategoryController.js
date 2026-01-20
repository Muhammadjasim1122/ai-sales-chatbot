import Category from "../models/Category.js";

export const addCategory = async (req, res) => {
    try {
        const { title, description, image, link } = req.body;

        // 🔹 Validate required fields
        if (!title) {
            return res.status(400).json({
                success: false,
                message: "Title is required!",
            });
        }

        let category;

        if (req.body.id) {
            // 🔹 Update existing category
            category = await Category.findByIdAndUpdate(
                req.body.id,
                { title, description, image, link, updatedAt: new Date() },
                { new: true }
            );

            if (!category) {
                return res.status(404).json({
                    success: false,
                    message: "Category not found!",
                });
            }
        } else {
            // 🔹 Create a new category
            category = new Category({ title, description, image, link });
            await category.save();
        }

        res.status(200).json({
            success: true,
            message: req.body.id ? "Category updated successfully!" : "Category created successfully!",
            data: category,
        });
    } catch (error) {
        console.error("❌ Error saving category:", error);
        res.status(500).json({ success: false, message: "Failed to save category!", error: error.message });
    }
};


export const getCategorys = async (req, res) => {
    try {
        const categorys = await Category.find().sort({ createdAt: -1 }); // Get all categorys sorted by latest

        if (categorys.length === 0) {
            return res.status(404).json({ success: false, message: "No categorys found!" });
        }

        res.status(200).json({ success: true, data: categorys });
    } catch (error) {
        console.error("❌ Error fetching categorys:", error);
        res.status(500).json({ success: false, message: "Failed to fetch categorys!", error: error.message });
    }
};
export const updateCategory = async (req, res) => {
    try {
        const { id, ...updateData } = req.body; // Extract `id` and update data from the request body

        // Find and update the category by ID
        const updatedCategory = await Category.findByIdAndUpdate(id, updateData, { new: true });

        if (!updatedCategory) {
            return res.status(404).json({ success: false, message: "Category not found!" });
        }

        res.status(200).json({ success: true, message: "Category updated successfully!", data: updatedCategory });
    } catch (error) {
        console.error("❌ Error updating category:", error);
        res.status(500).json({ success: false, message: "Failed to update category!", error: error.message });
    }
};

export const deleteCategory = async (req, res) => {
    try {
      const { id } = req.body;
  
      // Check if category exists
      const category = await Category.findById(id);
      if (!category) {
        return res.status(404).json({ success: false, message: "Category not found!" });
      }
  
      await Category.findByIdAndDelete(id);
      res.json({ success: true, message: "Category deleted successfully!" });
    } catch (error) {
      console.error("❌ Error deleting category:", error);
      res.status(500).json({ success: false, message: "Server error!" });
    }
  };
  


