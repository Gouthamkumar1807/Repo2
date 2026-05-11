const express = require('express');
const multer = require('multer');
const Booking = require('../models/bookingModel');
const router = express.Router();

// Multer setup for image uploads
const storage = multer.diskStorage({
  destination: './uploads/',
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}_${file.originalname}`);
  },
});
const upload = multer({ storage });

// Handle return request
router.post('/request', upload.single('image'), async (req, res) => {
    try {
        if (!req.file) return res.status(400).send('Image is required.');

        const { bookingId } = req.body;
        const imageUrl = `/uploads/${req.file.filename}`;

        const booking = await Booking.findById(bookingId);
        if (!booking) return res.status(404).send('Booking not found.');

        // Update returnRequest only after image upload is successful
        booking.returnRequest = { imageUrl, status: 'Pending' };
        await booking.save();

        res.send({ message: 'Return request submitted successfully.', booking });
    } catch (error) {
        console.error('Error handling return request:', error);
        res.status(500).send('Failed to process return request.');
    }
});



// Fetch all pending return requests for admin
router.get('/pending', async (req, res) => {
  try {
    const pendingRequests = await Booking.find({ 'returnRequest.status': 'Pending' })
      .populate('bike user');
    res.send(pendingRequests);
  } catch (error) {
    console.error('Error fetching pending requests:', error);
    res.status(500).send('Failed to fetch pending requests.');
  }
});

// Approve return request (Admin)
router.post('/approve', async (req, res) => {
  try {
      const { bookingId } = req.body;

      const booking = await Booking.findById(bookingId);
      if (!booking) return res.status(404).send('Booking not found.');

      booking.returnRequest.status = 'Approved';
      booking.bookedTimeSlots = { from: null, to: null }; // Clear booking slots
      await booking.save();

      res.send({ message: 'Return request approved successfully.', booking });
  } catch (error) {
      console.error('Error approving return request:', error);
      res.status(500).send('Failed to approve return request.');
  }
});


module.exports = router;
