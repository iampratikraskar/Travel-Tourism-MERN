// code required for managing reviews in the backend

import Review from '../Models/Review.js';
import Product from '../Models/Tour.js';

export const createReview = async (req, res) => {
    const tourId = req.params.tourId
    const newReview = new Review({...req.body})
    try {
        const savedReview = await newReview.save();

        await tourId.findByIdAndUpdate(tourId, {
            $push:{review: savedReview._id}
        })
        res.status(200).json({success: true, message: "Review has been created", data: savedReview })
    } catch (err) {
        res.status(500).json({success: false, message: "Failed to create review"})
    }
}

