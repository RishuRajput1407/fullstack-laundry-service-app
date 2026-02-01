import mongoose from 'mongoose';

const bookingSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please provide name'],
      trim: true,
      maxlength: [50, 'Name cannot exceed 50 characters'],
    },
    email: {
      type: String,
      required: [true, 'Please provide email'],
      lowercase: true,
      match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, 'Please provide a valid email'],
    },
    phone: {
      type: String,
      required: [true, 'Please provide phone number'],
    },
    address: {
      type: String,
      required: [true, 'Please provide address'],
    },
    service: {
      type: String,
      enum: ['laundry', 'dry-cleaning', 'express', 'carpet', 'shoes', 'sofa'],
      required: [true, 'Please select a service'],
    },
    pickupDate: {
      type: Date,
      required: [true, 'Please provide pickup date'],
    },
    pickupTime: {
      type: String,
      enum: ['morning', 'afternoon', 'evening'],
      required: [true, 'Please select pickup time'],
    },
    status: {
      type: String,
      enum: ['pending', 'confirmed', 'picked-up', 'processing', 'delivered', 'cancelled'],
      default: 'pending',
    },
    totalAmount: {
      type: Number,
      default: 0,
    },
    notes: String,
  },
  { timestamps: true }
);

export default mongoose.model('Booking', bookingSchema);
