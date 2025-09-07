const mongoose = require("mongoose");

const templateSchema = new mongoose.Schema({
  name: String,
  language: String,
  category: String,
  body: String,
  status: {
    type: String,
    enum: ["pending", "approved", "rejected"],
    default: "pending",
  },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Template", templateSchema);
