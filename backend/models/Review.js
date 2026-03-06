// code to manage reviews in the backend
import mongoose from 'mongoose';

const reviewSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    },
    userName: {
    type: String,
    required: true,
    },
    reviewText: {
    type: String,
    required: true,
    },
    rating: {
    type: Number,
    required: true,
    min: 1,
    max: 5,
    default: 0,
    },
}, {
  timestamps: true,
});

export default mongoose.model('Review', reviewSchema);