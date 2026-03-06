// const express = require('express');
import express from 'express';
// const { registerUser, loginUser } = require('../controllers/authController');
import { register as registerUser, login as loginUser } from '../Controllers/authController.js';

const router = express.Router();
router.post('/register', registerUser);
router.post("/login", loginUser);

export default router;