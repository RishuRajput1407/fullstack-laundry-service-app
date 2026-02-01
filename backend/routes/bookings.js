import express from 'express';
import Booking from '../models/Booking.js';

const router = express.Router();

// Get all bookings
router.get('/', async (req, res) => {
  try {
    const bookings = await Booking.find().sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      count: bookings.length,
      data: bookings,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// Create new booking
router.post('/', async (req, res) => {
  try {
    console.log('📥 Incoming booking request:', req.body);
    const { name, email, phone, address, service, pickupDate, pickupTime } = req.body;

    // Validate required fields
    if (!name || !email || !phone || !address || !service || !pickupDate || !pickupTime) {
      console.warn('❌ Missing fields:', { name, email, phone, address, service, pickupDate, pickupTime });
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields',
      });
    }

    // Create booking
    const booking = await Booking.create({
      name,
      email,
      phone,
      address,
      service,
      pickupDate,
      pickupTime,
      status: 'pending',
    });

    // TODO: Send confirmation email
    console.log(`✅ New booking created: ${booking._id}`);

    res.status(201).json({
      success: true,
      message: 'Booking created successfully',
      data: booking,
    });
  } catch (error) {
    console.error('❌ Booking creation error:', error);
    res.status(400).json({
      success: false,
      message: error.message || 'Error creating booking',
    });
  }
});

// Get bookings by status (must be before /:id route)
router.get('/status/:status', async (req, res) => {
  try {
    const bookings = await Booking.find({ status: req.params.status });
    res.status(200).json({
      success: true,
      count: bookings.length,
      data: bookings,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// Get bookings by service type (must be before /:id route)
router.get('/service/:service', async (req, res) => {
  try {
    const bookings = await Booking.find({ service: req.params.service });
    res.status(200).json({
      success: true,
      count: bookings.length,
      data: bookings,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// Get single booking (must be after more specific routes)
router.get('/:id', async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found',
      });
    }
    res.status(200).json({
      success: true,
      data: booking,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// Update booking
router.put('/:id', async (req, res) => {
  try {
    const booking = await Booking.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Booking updated successfully',
      data: booking,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
});

// Delete booking
router.delete('/:id', async (req, res) => {
  try {
    const booking = await Booking.findByIdAndDelete(req.params.id);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Booking deleted successfully',
      data: {},
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

export default router;
