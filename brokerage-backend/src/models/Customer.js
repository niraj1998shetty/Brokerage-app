const mongoose = require('mongoose');

const CustomerSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Customer name is required'],
      trim: true,
    },
    mobile: {
      type: String,
      required: [true, 'Mobile number is required'],
      match: [/^[6789]\d{9}$/, 'Please provide a valid 10-digit mobile number'],
    },
    area: {
      type: String,
      required: [true, 'Area is required'],
      trim: true,
    },
    type: {
      type: String,
      enum: ['furniture', 'room'],
      required: [true, 'Request type is required'],
    },
    status: {
      type: String,
      enum: ['New', 'In Progress', 'Booked', 'Completed', 'Cancelled'],
      default: 'New',
    },
    vendorId: {
      type: String,
      required: [true, 'Vendor ID is required'],
    },
    vendorName: {
      type: String,
      required: true,
    },
    vendorMobile: {
      type: String,
      required: true,
    },
    vendorRef: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      sparse: true,
    },
    description: {
      type: String,
      default: '',
    },
    notes: {
      type: String,
      default: '',
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
    updatedAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

// Index for faster queries
CustomerSchema.index({ vendorId: 1, status: 1 });
CustomerSchema.index({ area: 1 });
CustomerSchema.index({ createdAt: -1 });

module.exports = mongoose.model('Customer', CustomerSchema);
