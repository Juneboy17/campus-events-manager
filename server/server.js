
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");

const eventRoutes = require("./routes/event.routes");
const passwordRoutes = require("./routes/password.route");
const adminRoutes = require("./routes/admin.routes");

const app = express();

app.set("trust proxy", 1);

const allowedOrigins = new Set([
  "http://localhost:5173",
  ...(process.env.CLIENT_URL || "").split(",").map((origin) => origin.trim()).filter(Boolean),
]);

app.use(cors({
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.has(origin)) {
      return callback(null, true);
    }

    return callback(new Error(`Origin ${origin} is not allowed by CORS`));
  },
  credentials: true,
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
