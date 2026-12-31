const express = require("express");
const Enquiry = require("../models/Enquiry");

const router = express.Router();

router.post("/", async (req, res) => {

  try {

    const {
      propertyId,
      propertyTitle,
      customerName,
      email,
      phone,
      message,
    } = req.body;

    const enquiry = await Enquiry.create({
      propertyId,
      propertyTitle,
      customerName,
      email,
      phone,
      message,
    });

    res.status(201).json({
      message: "Enquiry submitted successfully",
      enquiry,
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      message: "Failed to submit enquiry",
    });

  }

});

module.exports = router;