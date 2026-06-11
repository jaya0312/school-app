const express = require("express");
const Class = require("../models/Class");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

//Create Class

router.post("/", authMiddleware, async (req, res) => {
    const { name } = req.body;
    const newClass = new Class({ name, createdBy: req.teacher.id });
    await newClass.save();
    res.json(newClass);
});

//Update Class
router.put("/:id", authMiddleware, async (req, res) => {
    const { name } = req.body;
    const updatedClass = await Class.findByIdAndUpdate(req.params.id, { name, updatedBy: req.teacher.id }, { new: true });
    res.json(updatedClass);
});


// get Classes

router.get("/", authMiddleware, async (req, res) => {
    const classes = await Class.find();
    res.json(classes);
});

//delete class
router.delete("/:id", authMiddleware, async (req, res) => {
    await Class.findByIdAndDelete(req.params.id);
    res.json({ message: "Class deleted" });
});

module.exports = router;