import Banner from "../models/Banner.js";

export const addBanner = async (req, res) => {
    try {
        const { title, description, image, link } = req.body;

        // 🔹 Validate required fields
        if (!title || !description || !image) {
            return res.status(400).json({
                success: false,
                message: "Title, description, and image are required!",
            });
        }

        let banner;

        if (req.body.id) {
            // 🔹 Update existing banner
            banner = await Banner.findByIdAndUpdate(
                req.body.id,
                { title, description, image, link, updatedAt: new Date() },
                { new: true }
            );

            if (!banner) {
                return res.status(404).json({
                    success: false,
                    message: "Banner not found!",
                });
            }
        } else {
            // 🔹 Create a new banner
            banner = new Banner({ title, description, image, link });
            await banner.save();
        }

        res.status(200).json({
            success: true,
            message: req.body.id ? "Banner updated successfully!" : "Banner created successfully!",
            data: banner,
        });
    } catch (error) {
        console.error("❌ Error saving banner:", error);
        res.status(500).json({ success: false, message: "Failed to save banner!", error: error.message });
    }
};


export const getBanners = async (req, res) => {
    try {
        const banners = await Banner.find().sort({ createdAt: -1 }); // Get all banners sorted by latest

        if (banners.length === 0) {
            return res.status(404).json({ success: false, message: "No banners found!" });
        }

        res.status(200).json({ success: true, data: banners });
    } catch (error) {
        console.error("❌ Error fetching banners:", error);
        res.status(500).json({ success: false, message: "Failed to fetch banners!", error: error.message });
    }
};
export const updateBanner = async (req, res) => {
    const { _id, ...rest } = req.body;

    if (!_id) {
        return res.status(400).json({ success: false, message: "ID is required for update!" });
    }

    const updatedBanner = await Banner.findByIdAndUpdate(_id, rest, { new: true });

    if (!updatedBanner) {
        return res.status(404).json({ success: false, message: "Banner not found!" });
    }

    res.status(200).json({ success: true, message: "Banner updated successfully!", data: updatedBanner });
};

export const deleteBanner = async (req, res) => {
    try {
      const { id } = req.body;
  
      if (!id) {
        return res.status(400).json({ success: false, message: "ID is required!" });
      }
  
      const banner = await Banner.findById(id);
      if (!banner) {
        return res.status(404).json({ success: false, message: "Banner not found!" });
      }
  
      await Banner.findByIdAndDelete(id);
      res.json({ success: true, message: "Banner deleted successfully!" });
    } catch (error) {
      console.error("❌ Error deleting banner:", error);
      res.status(500).json({ success: false, message: "Server error!" });
    }
  };
  


