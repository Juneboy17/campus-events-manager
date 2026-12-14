
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");

const eventRoutes = require("./routes/event.routes");
const passwordRoutes = require("./routes/password.route");
const adminRoutes = require("./routes/admin.routes");

const app = express();

app.set("trust proxy", 1);

app.use(cors({
  origin: process.env.CLIENT_URL || "http://localhost:5173",
  credentials: true
}));

app.use(express.json());
app.use(cookieParser());

// Health check
app.get("/", (req, res) => {
  res.json({
    message: "Campus Events Manager API is running!"
  });
});

// Authentication routes
app.use("/api/auth", require("./routes/auth.routes"));
app.use("/api/events", eventRoutes);
app.use("/api/password", passwordRoutes);
app.use("/api/admin", adminRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
