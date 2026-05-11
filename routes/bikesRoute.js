const express = require("express");
const router = express.Router();
const Bike = require("../models/bikeModel");

router.get("/getallbikes", async (req, res) => {
  console.log("Fetching all bikes");  // Add this line
  try {
    const bikes = await Bike.find({});
    console.log("Bikes fetched:", bikes);  // Log fetched data
    res.status(200).send(bikes);
  } catch (error) {
    console.error("Error fetching bikes:", error);
    return res.status(400).send(error);
  }
});

router.post("/addbike", async (req, res) => {
  try {
    const newbike = new Bike(req.body);
    await newbike.save();
    res.send("Bike added successfully");
  } catch (error) {
    return res.status(400).json(error);
  }
});

router.post("/editbike", async (req, res) => {
  try {
    const bike = await Bike.findOne({ _id: req.body._id });
    bike.name = req.body.name;
    bike.image = req.body.image;
    bike.rentPerHour = req.body.rentPerHour;
    bike.battery=req.body.battery;
    

    await bike.save();

    res.send("Bike details updated successfully");
  } catch (error) {
    return res.status(400).json(error);
  }
});

router.post("/deletebike", async (req, res) => {
  try {
    await Bike.findOneAndDelete({ _id: req.body.bikeid });

    res.send("Bike deleted successfully");
  } catch (error) {
    return res.status(400).json(error);
  }
});

module.exports = router;