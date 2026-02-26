const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const authRoutes = require("./routes/authRoutes");
const planetRoutes = require("./routes/planetRoutes");

const app = express();  // ✅ CREATE APP FIRST

app.use(cors());
app.use(express.json());

// ✅ THEN register routes
app.use("/api/auth", authRoutes);
app.use("/api/planets", planetRoutes);

mongoose.connect("mongodb://127.0.0.1:27017/exoplanets")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

app.get("/", (req, res) => {
  res.send("Exoplanet API Running");
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});