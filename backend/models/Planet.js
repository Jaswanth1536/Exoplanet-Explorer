const mongoose = require("mongoose");

const planetSchema = new mongoose.Schema({
  name: String,
  hostStar: String,
  discoveryYear: Number,
  discoveryMethod: String,
  distance: Number,
  radius: Number,
  mass: Number,
  habitabilityScore: Number
});

module.exports = mongoose.model("Planet", planetSchema);