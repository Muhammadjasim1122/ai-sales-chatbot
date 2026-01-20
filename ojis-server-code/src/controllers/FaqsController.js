import Faqs from "../models/Faqs.js";

export const addFaqs = async (req, res) => {
  try {
    console.log("📩 Received request body:", req.body);
    const { question, answer } = req.body;

    // 🔹 Validate required fields
    if (!question || !answer) {
      return res.status(400).json({
        success: false,
        message: "Question and answer required!",
      });
    }

    let faqs;

    if (req.body.id) {
      // 🔹 Update existing faqs
      faqs = await Faqs.findByIdAndUpdate(
        req.body.id,
        { question, answer, updatedAt: new Date() },
        { new: true }
      );

      if (!faqs) {
        return res.status(404).json({
          success: false,
          message: "Faqs not found!",
        });
      }
    } else {
      // 🔹 Create a new faqs
      faqs = new Faqs({ question, answer });
      await faqs.save();
    }

    res.status(200).json({
      success: true,
      message: req.body.id ? "Faqs updated successfully!" : "Faqs created successfully!",
      data: faqs,
    });
  } catch (error) {
    console.error("❌ Error saving faqs:", error);
    res.status(500).json({ success: false, message: "Failed to save faqs!", error: error.message });
  }
};


export const getFaqs = async (req, res) => {
  try {
    const faqss = await Faqs.find().sort({ createdAt: -1 }); // Get all faqss sorted by latest

    if (faqss.length === 0) {
      return res.status(200).json({ success: true, data: [] });
    }

    res.status(200).json({ success: true, data: faqss });
  } catch (error) {
    console.error("❌ Error fetching faqss:", error);
    res.status(500).json({ success: false, message: "Failed to fetch faqss!", error: error.message });
  }
};
export const updateFaqs = async (req, res) => {
  try {
    const { _id, ...rest } = req.body;

    if (!_id) {
      return res.status(400).json({ success: false, message: "FAQ ID is required!" });
    }

    const updatedFaqs = await Faqs.findByIdAndUpdate(_id, rest, { new: true });

    if (!updatedFaqs) {
      return res.status(404).json({ success: false, message: "Faq not found!" });
    }

    res.status(200).json({ success: true, message: "Faq updated successfully!", data: updatedFaqs });
  } catch (error) {
    console.error("❌ Error updating faqs:", error);
    res.status(500).json({ success: false, message: "Failed to update faqs!", error: error.message });
  }
};

export const deleteFaqs = async (req, res) => {
  try {
    const { id } = req.body;

    if (!id) {
      return res.status(400).json({ success: false, message: "ID is required!" });
    }

    const faqs = await Faqs.findById(id);
    if (!faqs) {
      return res.status(404).json({ success: false, message: "Faq not found!" });
    }

    await Faqs.findByIdAndDelete(id);
    res.json({ success: true, message: "Faq deleted successfully!" });
  } catch (error) {
    console.error("❌ Error deleting faq:", error);
    res.status(500).json({ success: false, message: "Server error!" });
  }
};



