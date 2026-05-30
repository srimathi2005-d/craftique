const express = require('express');
const router = express.Router();
const Contact = require('../models/Contact');

router.get("/test", (req, res) => {
  res.send("Contact route working ✅");
});

const { requireAuth, getAuth } = require('@clerk/express')

// Protected route to check current session/user
router.get('/me', requireAuth(), (req, res) => {
  const auth = getAuth(req)
  res.json({ user: auth });
});

// POST /api/contact (protected: requires authentication)
router.post("/", requireAuth(), async (req, res) => {
  try {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ msg: "All fields are required" });
    }

    // Associate the message with the authenticated user
    const auth = getAuth(req)
    const userId = auth?.userId || auth?.user_id || null

    const newMessage = new Contact({ name, email, message, user: userId });
    await newMessage.save();

    res.json({ msg: "Message received successfully ✅" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
});

module.exports = router;
