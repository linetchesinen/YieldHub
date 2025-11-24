import nodemailer from "nodemailer";
import { 
     GMAIL_USER,
     GOOGLE_CLIENT_ID,
     GOOGLE_CLIENT_SECRET, 
     GOOGLE_REFRESH_TOKEN 
    } from "../config/config.js";


const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    type: "OAuth2",
    user: GMAIL_USER, 
    clientId: GOOGLE_CLIENT_ID,
    clientSecret: GOOGLE_CLIENT_SECRET,
    refreshToken: GOOGLE_REFRESH_TOKEN,
  },
});

// sendEmail general fxn 
export const sendEmail = async ({ to, subject, html, text }) => {
  try {
    const info = await transporter.sendMail({
      from: `"YieldHub" <${GMAIL_USER}>`,
      to,
      subject,
      text,
      html,
    });

    console.log("Email sent:", info.messageId);
    return info;
  } catch (err) {
    console.error("Error sending email:", err);
    throw err;
  }
};

//  verification email
export const sendVerificationEmail = async (to, token) => {
  const subject = "Verify your email address"
  const html = `Your verification token are ${token}`
  const text = `Your verification token are ${token}`
  return sendEmail({ to, subject, html, text });
};

// password reset email
export const sendPasswordResetEmail = async (to, token) => {
   const subject = "Reset your password token"
  const html = `Your reset token are ${token}`
  const text = `Your reset token are ${token}`
  return sendEmail({ to, subject, html, text });
};


