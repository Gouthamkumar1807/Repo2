const express = require("express");
const router = express.Router();
const Booking = require("../models/bookingModel")
const Bike= require("../models/bikeModel")
const { v4: uuidv4 } = require('uuid');
const stripe=require("stripe")("sk_test_51QPq9wAgoTYK5Wngu801SE8Fejho2AEwXx9ZhnrEmA9CkkXeHp6i3Ew9dHkufKmlGGAz8dk3dTENs65gydVxtkvr00ccPxMDTR")
router.post("/bookbike", async (req, res) => {
    console.log("Received payload:", req.body);
    const { token } = req.body;

    try {
        const customer = await stripe.customers.create({
            email: token.email,
            source: token.id,
        });

        const payment = await stripe.charges.create(
            {
                amount: req.body.totalAmount * 100,
                currency: "usd",
                customer: customer.id,
                receipt_email: token.email,
            },
            {
                idempotencyKey: uuidv4(),
            }
        );

        if (payment) {
            req.body.transactionId = payment.source.id;

            // Ensure the bookedTimeSlots are stored correctly
            const newBooking = new Booking(req.body);
            await newBooking.save();

            const bike = await Bike.findOne({ _id: req.body.bike });
            bike.bookedTimeSlots.push(req.body.bookedTimeSlots); // Save booked time slots
            await bike.save();

            res.send("Your Booking is Successful");
        } else {
            return res.status(400).json({ error: "Payment failed" });
        }
    } catch (error) {
        console.log(error);
        return res.status(400).json(error);
    }
});




router.get("/getallbookings", async(req, res)=>{
    try {
        const bookings=await Booking.find().populate('bike')
        res.send(bookings)
        
    } catch (error) {
        return res.status(400).json(error)
    }
})
module.exports=router