const express = require("express");
const Student = require("../models/Student");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// Create Student
router.post("/", authMiddleware, async (req, res) => {
    const { name, emailId, classId, busId } = req.body;
    const newStudent = new Student({ name, emailId, classId, busId, createdBy: req.teacher.id });
    await newStudent.save();
    res.json(newStudent);
});


// Update Student
router.put("/:id", authMiddleware, async (req, res) => {
    const { name, emailId, classId, busId } = req.body;
    const updatedStudent = await Student.findByIdAndUpdate(req.params.id, 
        { name, emailId, classId, busId, updatedBy: req.teacher.id }, 
        { new: true }
    );
    res.json(updatedStudent);
});


// get Students

router.get("/", authMiddleware, async (req, res) => {
    const students = await Student.find().populate("classId", "name").populate("busId", "name");
    res.json(students.map(s => ({
        name: s.name,
        emailId: s.emailId,
        className: s.classId.name,
        busName: s.busId.name
    })));
});


// delete student
router.delete("/:id", authMiddleware, async (req, res) => {
    await Student.findByIdAndDelete(req.params.id);
    res.json({ message: "Student deleted" });
});

module.exports = router;