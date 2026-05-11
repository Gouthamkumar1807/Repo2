const express = require("express");
const router = express.Router();
const User = require("../models/userModel");


router.post('/login', async (req, res) => {
    const { username, password } = req.body;

    try {
        const user = await User.findOne({ username, password });
        if (user) {
            res.status(200).send(user);
        } else {
            res.status(400).send({ message: 'Invalid credentials' });
        }
    } catch (error) {
        res.status(500).send({ message: 'Internal server error' });
    }
});



router.post("/register", async (req, res) => {
    try {
        const { username, email } = req.body;

        // Check for duplicate username or email
        const existingUser = await User.findOne({
            $or: [{ username }, { email }],
        });

        if (existingUser) {
            return res.status(400).json({ message: "User with this username or email already exists" });
        }

        const newuser = new User(req.body);
        await newuser.save();
        res.status(200).send("User Registered Successfully");
    } catch (error) {
        return res.status(500).json({ message: "Internal server error" });
    }
});



router.post('/updatepassword', async (req, res) => {
    const { userId, currentPassword, newPassword } = req.body;
    console.log(currentPassword);

    try {
        const user = await User.findById(userId);

        if (!user) {
            return res.status(404).send({ message: 'User not found' });
        }

        if (user.password !== currentPassword) {
            return res.status(400).send({ message: 'Current password is incorrect' });
        }

        user.password = newPassword;
        await user.save();

        res.send({ message: 'Password updated successfully' });
    } catch (error) {
        res.status(500).send({ message: 'Error updating password', error });
    }
});


module.exports = router