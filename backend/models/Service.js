import mongoose from 'mongoose';

const serviceSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please provide service name'],
      enum: [
        'Premium Wash & Fold',
        'Deluxe Dry Cleaning',
        'Express Laundry',
        'Carpet Cleaning',
        'Shoe Cleaning',
        'Sofa Cleaning',
      ],
    },
    description: String,
    basePrice: {
      type: Number,
      required: true,
    },
    icon: String,
    features: [String],
    processingTime: {
      type: Number,
      description: 'Processing time in hours',
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model('Service', serviceSchema);
