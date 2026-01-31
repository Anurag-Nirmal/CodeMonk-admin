const jwt = require('jsonwebtoken');
const { validationResult } = require('express-validator');
const Admin = require('../models/Admin');
const { generateOTP, hashOTP, verifyOTP, getOTPExpiry } = require('../utils/otp');
const { sendOTPEmail } = require('../utils/mailer');

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE || '7d',
  });
};

// REQUEST OTP
exports.requestOTP = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }

    const { email } = req.body;

    if (!email.endsWith('@mnnit.ac.in')) {
      return res.status(400).json({
        success: false,
        message: 'Only @mnnit.ac.in emails are allowed',
      });
    }

    let admin = await Admin.findOne({ email }).select('+otpHash +otpExpiresAt');

    if (!admin) {
      admin = await Admin.create({ email, isActive: true });
    }

    if (!admin.isActive) {
      return res.status(403).json({ success: false, message: 'Admin inactive' });
    }

    const otp = generateOTP();
    admin.otpHash = await hashOTP(otp);
    admin.otpExpiresAt = getOTPExpiry();

    await admin.save({ validateBeforeSave: false });

    const sent = await sendOTPEmail(email, otp);
    if (!sent) {
      return res.status(500).json({ success: false, message: 'OTP email failed' });
    }

    res.json({ success: true, message: 'OTP sent successfully' });

  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// VERIFY OTP
exports.verifyOTP = async (req, res) => {
  try {
    const { email, otp } = req.body;

    const admin = await Admin.findOne({ email }).select('+otpHash +otpExpiresAt');
    if (!admin) {
      return res.status(401).json({ success: false, message: 'Invalid OTP' });
    }

    if (!admin.otpHash || new Date() > admin.otpExpiresAt) {
      return res.status(401).json({ success: false, message: 'OTP expired' });
    }

    const valid = await verifyOTP(otp, admin.otpHash);
    if (!valid) {
      return res.status(401).json({ success: false, message: 'Invalid OTP' });
    }

    admin.otpHash = undefined;
    admin.otpExpiresAt = undefined;
    admin.lastLogin = new Date();
    await admin.save({ validateBeforeSave: false });

    const token = generateToken(admin._id);

    res.json({
      success: true,
      token,
      admin: { id: admin._id, email: admin.email },
    });

  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET CURRENT ADMIN
exports.getMe = async (req, res) => {
  res.json({
    success: true,
    admin: { id: req.user._id, email: req.user.email },
  });
};
