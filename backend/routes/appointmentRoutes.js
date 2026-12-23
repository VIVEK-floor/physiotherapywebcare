
const express = require("express");
const router = express.Router();

const Appointment = require("../models/Appointment");

// CREATE APPOINTMENT
router.post("/", async (req, res) => {
  try {
    const {
      name,
      email,
      phone,
      service,
      date,
      message
    } = req.body;

    if (!name || !email || !phone || !service || !date) {
      return res.status(400).json({
        success: false,
        message: "Please fill all required fields."
      });
    }

    const appointment = await Appointment.create({
      name,
      email,
      phone,
      service,
      date,
      message
    });

    res.status(201).json({
      success: true,
      message: "Appointment booked successfully!",
      appointment
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to book appointment.",
      error: error.message
    });
  }
});

// GET ALL APPOINTMENTS
router.get("/", async (req, res) => {
  try {
    const appointments = await Appointment.find()
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      appointments
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to fetch appointments."
    });
  }
});

module.exports = router;
