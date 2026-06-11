const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
    name: String,
    emailId: String,
    classId: { type: mongoose.Schema.Types.ObjectId, ref: "Class" },
    busId: { type: mongoose.Schema.Types.ObjectId, ref: "Bus" },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "Teacher" },
    updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: "Teacher" }
}, { timestamps: true });

module.exports = mongoose.model("Student", studentSchema);