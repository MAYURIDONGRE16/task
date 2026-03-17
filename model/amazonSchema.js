const mongoose = require("mongoose");
const amazonSchema = new mongoose.Schema({
  sliderTitle: { type: String, required: true },
  sliderCaption: { type: String, required: true },
  sliderImage: { type: [String]},
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("carousel", amazonSchema);