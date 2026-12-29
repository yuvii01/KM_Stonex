const mongoose = require('mongoose');

const enquirySchema = new mongoose.Schema({
  fullName: {
    type: String,
    required: true,
    trim: true,
    maxlength: 120,
  },
  mobileNumber: {
    type: String,
    required: true,
    trim: true,
    maxlength: 30,
  },
  requirements: {
    type: String,
    required: true,
    trim: true,
    maxlength: 3000,
  },
  sourcePage: {
    type: String,
    default: '/',
    trim: true,
  },
  isSeen: {
    type: Boolean,
    default: false,
    index: true,
  },
  seenAt: {
    type: Date,
    default: null,
  },
}, { timestamps: true });

enquirySchema.set('toJSON', {
  virtuals: true,
  versionKey: false,
  transform: function (_doc, ret) {
    delete ret._id;
  },
});

module.exports = mongoose.model('Enquiry', enquirySchema);
