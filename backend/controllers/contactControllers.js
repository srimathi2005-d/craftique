const Contact = require('../models/Contact');

// POST /api/contact
const sendMessage = async (req, res) => {
  try {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ msg: "All fields are required" });
    }

    const newContact = await Contact.create({ name, email, message });

    res.status(201).json({
      msg: "Message received!",
      data: newContact
    });
  } catch (error) {
    res.status(500).json({
      msg: "Server Error",
      error: error.message
    });
  }
};

module.exports = { sendMessage };
