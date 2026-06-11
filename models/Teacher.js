const mongoose = require("mongoose");

const teacherSchema = new mongoose.Schema({
    name: String,
    emailId: { type: String, unique: true, required: true },
    phoneNumber: { type: String, unique: true, required: true },
    password: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model("Teacher", teacherSchema);