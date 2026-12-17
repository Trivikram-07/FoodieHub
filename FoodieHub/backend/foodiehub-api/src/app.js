
const express = require("express");
const cors = require("cors");
const path = require("path");

const authRoutes = require("./modules/auth/auth.routes");

const app = express();

app.use(cors());
app.use(express.json());

app.use(express.static(path.join(__dirname, "../../../frontend")));

// Health check
app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "FoodieHub backend is running!"
    });
});

// Authentication routes
app.use("/api/auth", authRoutes);

module.exports = app;
