import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, "Invalid email format"]
    },
    name: { type: String, required: true, trim: true },
    password: { type: String, required: true, minlength: 6 },
    phone: { type: String, trim: true },
    role: {
      type: String,
      enum: ["farmer", "expert", "admin"],
      default: "farmer"
    },
    onboarded: { type: Boolean, default: false },
    verified: { type: Boolean, default: false },
    verificationCode: String,
    verificationCodeExpires: Date,
    resetPassword: String,
    passwordExpires: Date,
    languages: [{ type: String }],
    location: {
      country: String,
      region: String,
      coordinates: { lat: Number, lng: Number }
    },
    refreshToken: String
  }, 
  { timestamps: true }
);

//Hashing password before saving
userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Compare passwords
userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

export default mongoose.model("User", userSchema);
