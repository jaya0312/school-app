const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const Teacher = require("../models/Teacher");

const router = express.Router();

// Register Teacher
router.post('/', async (req, res) => {
    const { name, emailId, phoneNumber, password } = req.body;
    const existingTeacher = await Teacher.findOne({ $or: [{ emailId }, { phoneNumber }] });
    if (existingTeacher) return res.status(400).json({ error: 'An account already exists' });
    
    const hashedPassword = await bcrypt.hash(password, 10);
    const teacher = new Teacher({ name, emailId, phoneNumber, password: hashedPassword });
    await teacher.save();
    res.json({ message: 'Teacher registered' });
});



// Create Teacher (Register)
// router.post("/", async (req, res) => {
//     try {
//         const { name, emailId, phoneNumber, password } = req.body;
//         const hashedPassword = await bcrypt.hash(password, 10);
//         const newTeacher = new Teacher({ name, emailId, phoneNumber, password: hashedPassword });
//         await newTeacher.save();
//         res.status(201).json(newTeacher);
//     } catch (error) {
//         res.status(500).json({ message: "Error creating teacher", error });
//     }
// });


// Get All Teachers
router.get("/", async (req, res) => {
    try {
        const teachers = await Teacher.find();
        res.json(teachers);
    } catch (error) {
        res.status(500).json({ message: "Error fetching teachers", error });
    }
});


// Get Single Teacher by ID
router.get("/:id", async (req, res) => {
    try {
        const teacher = await Teacher.findById(req.params.id);
        if (!teacher) return res.status(404).json({ message: "Teacher not found" });
        res.json(teacher);
    } catch (error) {
        res.status(500).json({ message: "Error fetching teacher", error });
    }
});

// Update Teacher by ID
router.put("/:id", async (req, res) => {
    try {
        const { name, emailId, phoneNumber, password } = req.body;
        const updateData = { name, emailId, phoneNumber };

        if (password) {
            updateData.password = await bcrypt.hash(password, 10);
        }

        const updatedTeacher = await Teacher.findByIdAndUpdate(req.params.id, updateData, { new: true });
        if (!updatedTeacher) return res.status(404).json({ message: "Teacher not found" });
        res.json(updatedTeacher);
    } catch (error) {
        res.status(500).json({ message: "Error updating teacher", error });
    }
});


// Delete Teacher by ID
router.delete("/:id", async (req, res) => {
    try {
        const deletedTeacher = await Teacher.findByIdAndDelete(req.params.id);
        if (!deletedTeacher) return res.status(404).json({ message: "Teacher not found" });
        res.json({ message: "Teacher deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Error deleting teacher", error });
    }
});

// Login Teacher& Generate Token
router.post("/login", async (req, res) => {
    const { phoneNumber, password } = req.body;
    const teacher = await Teacher.findOne({ phoneNumber });
    if (!teacher || !(await bcrypt.compare(password, teacher.password))) {
        return res.status(401).json({ message: "Invalid credentials" });
    }
    const token = jwt.sign({ teacherid: teacher._id }, process.env.JWT_SECRET, { expiresIn: "1h" });
    res.json({ token });
});



module.exports = router;