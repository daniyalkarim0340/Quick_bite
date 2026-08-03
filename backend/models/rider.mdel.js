import mongoose from 'mongoose';

const riderSchema = new mongoose.Schema({
  firstName: {
    type: String,
    required: [true, 'First name is required'],
    trim: true
  },
  lastName: {
    type: String,
    required: [true, 'Last name is required'],
    trim: true
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    trim: true
  },
  phone: {
    type: String,
    required: [true, 'Phone number is required'],
    trim: true
  },
  address: {
    type: String,
    required: [true, 'Address is required'],
    trim: true
  },
  vehicleType: {
    type: String,
    required: true,
    enum: ['Bicycle', 'E-Bike', 'Scooter'],
  },
  experience: {
    type: String,
    required: true,
    enum: ['No experience', 'Some experience', 'Experienced driver', 'Professional driver'],
  },
  availability: {
    type: String,
    required: true,
    enum: [
      'Weekends only', 
      'Evenings only', 
      'Part-time (20-30 hrs/week)', 
      'Full-time (40+ hrs/week)', 
      'Flexible schedule'
    ],
  },
  bio: {
    type: String,
    trim: true,
    // Maps to "Tell us about yourself"
    maxLength: [1000, 'Bio is too long']
  },
  agreedToTerms: {
    type: Boolean,
    required: true,
    // Ensures they cannot submit without checking the box
    validate: [v => v === true, 'Terms must be accepted']
  }
}, {
  timestamps: true, // Automatically tracks when they applied
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Helper for your Admin Table
riderSchema.virtual('fullName').get(function() {
  return `${this.firstName} ${this.lastName}`;
});

const Rider = mongoose.model('Rider', riderSchema);

export default Rider;