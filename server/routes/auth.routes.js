const express = require('express');
const { body } = require('express-validator');
const { requestOTP, verifyOTP, getMe } = require('../controllers/auth.controller');
const { protect } = require('../middleware/auth.middleware');

const router = express.Router();

router.post(
  '/request-otp',
  body('email').isEmail(),
  requestOTP
);

router.post(
  '/verify-otp',
  body('email').isEmail(),
  body('otp').isLength({ min: 6, max: 6 }),
  verifyOTP
);

router.get('/me', protect, getMe);

module.exports = router;
