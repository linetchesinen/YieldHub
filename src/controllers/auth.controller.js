
import crypto from "crypto";
import User from "../models/user.model.js";
import jwt from "jsonwebtoken"
import { sendPasswordResetEmail, sendVerificationEmail } from "../services/email.service.js";

//  ========= SIGNUP /REG USER =========
export const registerUser = async (req, res) => {
  try {
    const {name,email,password } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

  
    const verificationCode = crypto.randomInt(100000, 999999).toString();
    const verificationCodeExpires = Date.now() + 10 * 60 * 1000;

    
    const user = await User.create({
      email,
      name,
      password,
      verified: false,
      verificationCode,
      verificationCodeExpires,
    });

    // Send code 
    await sendVerificationEmail(user.email, verificationCode);
    console.log(`Verification code for ${email}: ${verificationCode}`);
    req.session.pendingEmail = user.email

    res.status(201).json({
      message: "User registered successfully. Check your email for the code.",
      email:user.email
    });
  } catch (error) {
    console.error("Register error:", error);
    res.status(500).json({ message: "Server error" });
  }
};


export const verifyCode = async (req, res) => {
  try {
    const {code } = req.body;
    // console.log(req.session)

    const email = req.session.pendingEmail
    console.log("email to veryfy ",code)

    if (!email || !code) {
      return res.status(400).json({ message: "Email and code are required" });
    }

    // Find the user by email and code
    const user = await User.findOne({ email, verificationCode: code, verified: false });
    if (!user) {
      return res.status(400).json({ message: "Invalid code or user already verified" });
    }

    // Check if code has expired
    if (user.verificationCodeExpires < Date.now()) {
      return res.status(400).json({ message: "Verification code expired" });
    }

    // Mark verified and clean up
    user.verified = true;
    user.verificationCode = undefined;
    user.verificationCodeExpires = undefined;
    await user.save();

    // Create token and send cookie
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    res.status(200).json({
      message: "Account verified successfully",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });
    delete req.session.pendingEmail;

  } catch (error) {
    console.error("Verify error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// ========== RESEND OTP

export const resendOtp = async (req, res) => {
  try {
    const {mode } = req.body;
    const email = req.session.email
    if (!email) {
      return res.status(400).json({ message: "Email is required" });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (mode === "verifyEmail" && user.verified) {
      return res.status(400).json({ message: "User already verified" });
    }

    const newCode = crypto.randomInt(100000, 999999).toString();
    user.verificationCode = newCode;
    user.verificationCodeExpires = Date.now() + 10 * 60 * 1000;
    await user.save();

    await sendVerificationEmail(user.email, newCode);
    console.log(`Resent code to ${email}: ${newCode}`);

    res.status(200).json({ message: "New OTP sent to your email." });
  } catch (error) {
    console.error("Resend OTP error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// ========== FORGOT PASSWORD ==========
export const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;
    const user = await User.findOne({ email });

    if (!user) return res.status(404).json({ message: "User not found" });

    const resetCode = crypto.randomInt(100000, 999999).toString();
    user.resetPassword = resetCode;
    user.passwordExpires = Date.now() + 10 * 60 * 1000;
    await user.save();

    // Save email in session  and send th code
    sendPasswordResetEmail(user.email,resetCode)
    req.session.resetEmail = user.email

    console.log(`Reset code for ${email}: ${resetCode}`);

    res.status(200).json({ message: "Reset code sent to email",email:user.email });
  } catch (error) {
    console.error("Forgot password error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// ============ RESET PASSWORD ============

export const verifyResetCode = async (req, res) => {
  try {
    const { code } = req.body;
    const email = req.session.pendingEmail;

    if (!email || !code) {
      return res.status(400).json({ message: "Email and code are required" });
    }

    const user = await User.findOne({ email, verificationCode: code, verified: false });
    if (!user) return res.status(400).json({ message: "Invalid code or already verified" });

    if (user.verificationCodeExpires < Date.now()) {
      return res.status(400).json({ message: "Verification code expired" });
    }

    user.verified = true;
    user.verificationCode = undefined;
    user.verificationCodeExpires = undefined;

    // Create tokens
    const { accessToken, refreshToken } = createTokens(user);
    user.refreshToken = refreshToken;
    await user.save();

    // Set cookies
    res.cookie("accessToken", accessToken, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict", maxAge: 15*60*1000 });
    res.cookie("refreshToken", refreshToken, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict", maxAge: 7*24*60*60*1000 });

    res.status(200).json({
      message: "Account verified successfully",
      user: { id: user._id, name: user.name, email: user.email }
    });

    delete req.session.pendingEmail;
  } catch (error) {
    console.error("Verify error:", error);
    res.status(500).json({ message: "Server error" });
  }
};


export const resetPassword = async (req, res) => {
  try {
    const { password:newPassword } = req.body;

    if (!req.session.resetVerified || !req.session.resetEmail) {
      return res.status(403).json({ message: "Unauthorized or session expired" });
    }

     if (!newPassword) {
      return res.status(400).json({ message: "Password required" });
    }
     
    const user = await User.findOne({ email: req.session.resetEmail });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    user.password = newPassword;
    user.resetPassword = undefined;
    user.passwordExpires = undefined;
    await user.save();

    req.session.destroy();

    res.status(200).json({ message: "Password reset successful" });
  } catch (error) {
    console.error("Reset password error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// // ============ LOGIN USER ============

const createTokens = (user) => {
  const accessToken = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "15m" });
  const refreshToken = jwt.sign({ id: user._id }, process.env.JWT_REFRESH_SECRET, { expiresIn: "7d" });
  return { accessToken, refreshToken };
};

export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ message: "Email and password required" });

    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: "User not found" });
    if (!user.verified) return res.status(403).json({ message: "Please verify your email" });

    const isMatch = await user.matchPassword(password);
    if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

    const { accessToken, refreshToken } = createTokens(user);
    user.refreshToken = refreshToken;
    await user.save();

    res.cookie("accessToken", accessToken, { httpOnly: true, secure: true, sameSite: "strict", maxAge: 15*60*1000 });
    res.cookie("refreshToken", refreshToken, { httpOnly: true, secure: true, sameSite: "strict", maxAge: 7*24*60*60*1000 });

    res.status(200).json({
      message: "Login successful",
      user: { id: user._id, name: user.name,onboarded:user.onboarded, email: user.email,role:user.role || "farmer"}
    });

  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ message: "Server error" });
  }
};


// =========== REFRESH TOKEN =======

export const refreshAccessToken = async (req, res) => {
  try {
    const token = req.cookies.refreshToken;
    if (!token) return res.status(401).json({ message: "No refresh token provided" });

    const user = await User.findOne({ refreshToken: token });
    if (!user) return res.status(403).json({ message: "Invalid refresh token" });

    jwt.verify(token, process.env.JWT_REFRESH_SECRET, (err) => {
      if (err) return res.status(403).json({ message: "Expired or invalid refresh token" });

      const accessToken = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "15m" });
      res.cookie("accessToken", accessToken, { httpOnly: true, secure: true, sameSite: "strict", maxAge: 15*60*1000 });

      res.status(200).json({ message: "Access token refreshed" });
    });

  } catch (error) {
    console.error("Refresh token error:", error);
    res.status(500).json({ message: "Server error" });
  }
};


// ========= LOGOUT =============

export const logoutUser = async (req, res) => {
  try {
    const token = req.cookies.refreshToken;
    if (token) {
      const user = await User.findOne({ refreshToken: token });
      if (user) {
        user.refreshToken = null;
        await user.save();
      }
    }

    res.clearCookie("accessToken");
    res.clearCookie("refreshToken");
    res.status(200).json({ message: "Logged out successfully" });
  } catch (error) {
    console.error("Logout error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

export const getMe = async (req, res) => {
  try {
    const token = req.cookies.accessToken;
    if (!token) return res.status(401).json({ message: "Not authenticated" });

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id).select("-password -refreshToken");

    if (!user) return res.status(404).json({ message: "User not found" });

    res.json({
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role || "farmer",
    });
  } catch (err) {
    console.error("GET ME ERROR:", err);
    res.status(401).json({ message: "Invalid or expired token" });
  }
};
