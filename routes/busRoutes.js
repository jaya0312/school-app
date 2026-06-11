const express = require("express");
const Bus = require("../models/Bus");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// Create Bus
router.post("/", authMiddleware, async (req, res) => {
    const { name } = req.body;
    const newBus = new Bus({ name, createdBy: req.text.teacherid });
    await newBus.save();
    res.json(newBus);
});

// Update Bus
router.put("/:id", authMiddleware, async (req, res) => {
    const { name } = req.body;
    const updatedBus = await Bus.findByIdAndUpdate(req.params.id, { name, updatedBy: req.teacher.id }, { new: true });
    res.json(updatedBus);
});

// get Buses

router.get("/", authMiddleware, async (req, res) => {
    const buses = await Bus.find();
    res.json(buses);
});

// delete bus
router.delete("/:id", authMiddleware, async (req, res) => {
    await Bus.findByIdAndDelete(req.params.id);
    res.json({ message: "Bus deleted" });
});

module.exports = router;