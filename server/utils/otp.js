const bcrypt = require('bcryptjs');

exports.generateOTP = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

exports.hashOTP = async (otp) => {
  const salt = await bcrypt.genSalt(10);
  return bcrypt.hash(otp, salt);
};

exports.verifyOTP = async (otp, hashedOTP) => {
  return bcrypt.compare(otp, hashedOTP);
};

// Fixed expiry: 5 minutes ONLY
exports.getOTPExpiry = () => {
  return new Date(Date.now() + 5 * 60 * 1000);
};
