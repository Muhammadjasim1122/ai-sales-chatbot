import Social from "../models/SocialAccounts.js";

export const addContact = async (req, res) => {
  try {
    // const { email, phone, whatsapp, facebook, instagram, tiktok, headquarters } = req.body;

    const { email, phone, whatsapp, facebook, instagram, tiktok, youtube, linkedin, twitter } = req.body;

    console.log("🔹 Received Data:", req.body);

    const newSocial = new Social({
      email,
      phone,
      whatsapp,
      facebook,
      instagram,
      tiktok,
      youtube,
      linkedin,
      twitter,
      // headquarters,
    });

    console.log("📤 Saving contact to DB...");
    await newSocial.save();
    console.log("✅ Contact saved successfully!");

    res.status(201).json({
      success: true,
      message: "Contact saved successfully!",
      data: newSocial,
    });
  } catch (error) {
    console.error("❌ Error saving contact:", error);
    res.status(500).json({ success: false, message: "Failed to save contact!", error: error.message });
  }
};

export const getContact = async (req, res) => {
  try {
    const contacts = await Social.find().sort({ createdAt: -1 }).limit(1);
    console.log("🔍 Retrieved Contact:", contacts);

    if (!contacts.length) {
      return res.status(200).json({ success: true, data: null });
    }

    res.status(200).json({ success: true, data: contacts[0] });
  } catch (error) {
    console.error("❌ Error fetching latest contact:", error);
    res.status(500).json({ success: false, message: "Failed to fetch latest contact!", error: error.message });
  }
}