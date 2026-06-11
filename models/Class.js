const mongoose = require("mongoose");

const classSchema = new mongoose.Schema({
    name: String,
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "Teacher" },
    updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: "Teacher" }
}, { timestamps: true });

module.exports = mongoose.model("Class", classSchema);