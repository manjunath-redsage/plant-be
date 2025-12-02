// utils/sendOTP.js
const nodemailer = require("nodemailer");
require("dotenv").config();

const transportOptions = {
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT || 587),
  secure: process.env.SMTP_SECURE === "true", // true for 465, false for 587
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
  // Optional TLS fallback options
  tls: {
    rejectUnauthorized: process.env.SMTP_IGNORE_TLS === "true" ? false : true
  }
};

const transporter = nodemailer.createTransport(transportOptions);

// optional verify step to debug connection problems
transporter.verify((err, success) => {
  if (err) {
    console.error("SMTP verify failed:", err);
  } else {
    console.log("SMTP server is ready to take messages");
  }
});

exports.sendMailOTP = async (email, otp) => {
  const from = process.env.EMAIL_FROM || process.env.SMTP_USER;

  const msg = {
    from,
    to: email,
    subject: "Your OTP Code",
    text: `Your OTP is: ${otp}. It will expire in 2 minutes.`,
    html: `<p>Your OTP is: <strong>${otp}</strong></p><p>This code expires in 2 minutes.</p>`
  };

  await transporter.sendMail(msg);
};
