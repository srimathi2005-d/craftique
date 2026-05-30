const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db");

const app = express();
dotenv.config();
connectDB();

if (!process.env.CLERK_SECRET_KEY) {
  console.warn('Warning: CLERK_SECRET_KEY is not set. Protected routes that rely on Clerk will fail until you set this in backend/.env');
} else {
  console.log('Clerk secret key detected — authentication middleware is active.');
}

const { clerkMiddleware } = require('@clerk/express')

app.use(cors());
app.use(express.json());

// Attach Clerk auth to requests (req.auth) — uses CLERK_SECRET_KEY from env
app.use(clerkMiddleware());

// Routes
app.use("/api/contact", require("./routes/contactRoutes"));
app.use("/api/payments/razorpay", require("./routes/paymentsRazorpay"));  // ✅ Razorpay route

app.get("/", (req, res) => {
  res.send("CustomCrafter API is running 🚀");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
