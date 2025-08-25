import nodemailer from 'nodemailer';

export const sendOtpEmail = async (email, otp) => {
  try {
    // Create transporter
    const transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com', // Gmail SMTP host
      port: 587, // TLS port
      secure: false, // true for 465, false for 587
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    // Email content
    const message = {
      from: `"Your App Name" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: 'Your One-Time Password (OTP) for Login',
      text: `Your OTP for login is ${otp}. It is valid for 5 minutes.`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 500px; margin: auto; padding: 20px; border: 1px solid #ddd; border-radius: 8px;">
          <h2 style="color: #4CAF50; text-align: center;">Your OTP Code</h2>
          <p style="font-size: 16px;">Hello,</p>
          <p style="font-size: 16px;">Your OTP for login is:</p>
          <h3 style="background: #f0f0f0; padding: 10px; text-align: center; border-radius: 4px;">${otp}</h3>
          <p style="font-size: 14px; color: #555;">This code is valid for <strong>5 minutes</strong>. Please do not share it with anyone.</p>
          <p style="font-size: 14px; color: #999; text-align: center;">If you didn’t request this, you can safely ignore this email.</p>
        </div>
      `,
    };

    // Send email
    const info = await transporter.sendMail(message);
    console.log(`OTP email sent: ${info.messageId}`);
  } catch (error) {
    console.error('Error sending OTP email:', error);
    throw new Error('Failed to send OTP email.');
  }
};
