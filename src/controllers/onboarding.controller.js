import User from "../models/user.model.js";
import Farmer from "../models/farmer.model.js";
import Expert from "../models/expert.model.js";

export const completeOnboarding = async (req, res) => {
  try {
    const userId = req.id;
    const {
      role,
      country,
      region,
      languages,
      farmType,
      crops,
      qualifications,
      specialties,
      bio
    } = req.body;
    
    console.log(role,languages,specialties,qualifications)
    // ==== GENERAL USER
    const updatedUser = await User.findByIdAndUpdate(
      userId,
      {
        role,
        onboarded:true,
        languages: Array.isArray(languages) ? languages : [languages],
        location: { country, region },
      },
      { new: true }
    );

    // === FARMER
    if (role === "farmer") {
      await Farmer.findOneAndUpdate(
        { userId },
        {
          userId,
          farmType,
          crops: Array.isArray(crops) ? crops : [crops],
          region
        },
        { upsert: true, new: true }
      );
    }

    // ======= EXPERT 
    if (role === "expert") {
      await Expert.findOneAndUpdate(
        { userId },
        {
          userId,
          qualifications: qualifications.split(",").map(s => s.trim()),
          specialties: specialties.split(",").map(s => s.trim()),
          bio,
          region,
          country
        },
        { upsert: true, new: true }
      );
    }

    res.status(200).json({
      success: true,
      message: "Onboarding completed successfully",
      user: updatedUser
    });

  } catch (error) {
    console.error("Onboarding error:", error);
    res.status(500).json({ message: "Server error" });
  }
};
