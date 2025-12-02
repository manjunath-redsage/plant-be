const { sendMailOTP } = require("../utils/sendOTP");

let otpStore = {}; // temporary memory store

// Generate 6-digit OTP
const generateOTP = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

exports.sendOTP = async (req, res) => {
  const { email } = req.body;

  if (!email)
    return res.status(400).json({ success: false, message: "Email required" });

  const otp = generateOTP();

  otpStore[email] = {
    otp,
    expiresAt: Date.now() + 2 * 60 * 1000, // 2 minutes validity
  };

  try {
    await sendMailOTP(email, otp);

    res.json({
      success: true,
      message: "OTP sent successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Email sending failed",
      error,
    });
  }
};

exports.verifyOTP = (req, res) => {
  const { email, otp } = req.body;

  if (!otpStore[email])
    return res.status(400).json({ success: false, message: "OTP not sent" });

  if (Date.now() > otpStore[email].expiresAt)
    return res.status(400).json({ success: false, message: "OTP expired" });

  if (otpStore[email].otp !== otp)
    return res.status(400).json({ success: false, message: "Wrong OTP" });

  delete otpStore[email];

  res.json({
    success: true,
    message: "OTP verified successfully",
  });
};


