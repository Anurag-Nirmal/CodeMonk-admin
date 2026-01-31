const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT),
  secure: false, // true only for 465
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

// Verify SMTP on server start
transporter.verify((error) => {
  if (error) {
    console.error('❌ SMTP ERROR:', error.message);
  } else {
    console.log('✅ SMTP server ready');
  }
});

exports.sendOTPEmail = async (email, otp) => {
  try {
    await transporter.sendMail({
      from: process.env.SMTP_FROM,
      to: email,
      subject: 'Admin Login OTP',
      html: `
        <h2>Admin Login Verification</h2>
        <p>Your OTP is:</p>
        <h1 style="letter-spacing: 4px;">${otp}</h1>
        <p>This OTP is valid for 5 minutes.</p>
        <p><b>Do not share this OTP.</b></p>
      `,
    });

    return true; // 🔥 THIS FIXES YOUR UI ISSUE
  } catch (error) {
    console.error('Email send failed:', error.message);
    return false;
  }
};
