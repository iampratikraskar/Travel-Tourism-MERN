import express from 'express';
import { createReview, } from '../Controllers/reviewsController.js';
import { verifyUser } from '../utils/verifyTokenUtils.js'

const router=express.Router()

router.post('/:tourId',verifyUser,createReview)

export default router