const express = require("express");

const Property = require("../models/Property");

const router = express.Router();


/* =========================
   ADD PROPERTY
========================= */

router.post("/", async (req, res) => {

  try {

    const {
      title,
      type,
      price,
      area,
      bedrooms,
      location,
      description,
      image,
    } = req.body;


    const property = await Property.create({
      title,
      type,
      price,
      area,
      bedrooms,
      location,
      description,
      image,
      status: "Available",
    });


    res.status(201).json({
      message: "Property added successfully",

      property,
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      message: "Failed to add property",
    });
  }
});


/* =========================
   GET ALL PROPERTIES
========================= */

router.get("/", async (req, res) => {

  try {

    const properties =
      await Property.find().sort({
        createdAt: -1,
      });


    res.json(properties);

  } catch (error) {

    console.error(error);

    res.status(500).json({
      message: "Failed to get properties",
    });
  }
});


/* =========================
   GET AVAILABLE PROPERTIES
========================= */

router.get("/available", async (req, res) => {

  try {

    const properties =
      await Property.find({
        status: "Available",
      }).sort({
        createdAt: -1,
      });


    res.json(properties);

  } catch (error) {

    console.error(error);

    res.status(500).json({
      message:
        "Failed to get available properties",
    });
  }
});


/* =========================
   GET SOLD PROPERTIES
========================= */

router.get("/sold", async (req, res) => {

  try {

    const properties =
      await Property.find({
        status: "Sold",
      }).sort({
        createdAt: -1,
      });


    res.json(properties);

  } catch (error) {

    console.error(error);

    res.status(500).json({
      message:
        "Failed to get sold properties",
    });
  }
});


/* =========================
   DASHBOARD COUNT
========================= */

router.get("/dashboard/count", async (req, res) => {

  try {

    const total =
      await Property.countDocuments();

    const available =
      await Property.countDocuments({
        status: "Available",
      });

    const sold =
      await Property.countDocuments({
        status: "Sold",
      });


    res.json({
      total,
      available,
      sold,
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      message:
        "Failed to get dashboard count",
    });
  }
});


module.exports = router;