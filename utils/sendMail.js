import nodemailer from "nodemailer";

export const sendOTPEmail = async (email, otp) => {
  try {
    // Create transporter
    const transporter = nodemailer.createTransport({
      service: "gmail", // Or your SMTP details
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    // Email content
    const mailOptions = {
      from: `"Your App Name" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "🔐 Your One-Time Password (OTP)",
      text: `Your OTP is: ${otp}. It will expire in 5 minutes.`,
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6; padding: 20px;">
          <h2 style="color: #333;">Your OTP Code</h2>
          <p>Use the OTP below to complete your login. This code is valid for <strong>5 minutes</strong>.</p>
          <div style="font-size: 24px; font-weight: bold; color: #2e86de; margin: 15px 0;">${otp}</div>
          <p>If you didn’t request this code, you can safely ignore this email.</p>
          <hr/>
          <small style="color: #888;">This is an automated email. Please do not reply.</small>
        </div>
      `,
    };

    // Send email
    const info = await transporter.sendMail(mailOptions);
    console.log(`✅ OTP email sent to ${email}: ${info.messageId}`);
    return info;
  } catch (error) {
    console.error("❌ Error sending OTP email:", error);
    throw new Error("Failed to send OTP email");
  }
};
