const express = require("express");
const Booking = require("../models/Booking");
const Property = require("../models/Property");

const router = express.Router();

router.post("/", async (req, res) => {

  try {

    const {
      propertyId,
      propertyTitle,
      customerName,
      email,
      phone,
      bookingDate,
      advanceAmount,
    } = req.body;

    const property =
      await Property.findById(propertyId);

    if (!property) {
      return res.status(404).json({
        message: "Property not found",
      });
    }

    if (property.status === "Sold") {
      return res.status(400).json({
        message: "This property is already sold",
      });
    }

    const booking = await Booking.create({
      propertyId,
      propertyTitle,
      customerName,
      email,
      phone,
      bookingDate,
      advanceAmount,
    });

    // Change property status to Sold
    property.status = "Sold";

    await property.save();

    res.status(201).json({
      message:
        "Booking successful. Property is now Sold.",
      booking,
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      message: "Booking failed",
    });

  }

});

module.exports = router;