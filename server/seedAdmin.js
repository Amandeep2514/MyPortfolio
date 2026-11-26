import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import User from "./models/user.model.js";

const DB_URI = process.env.MONGODB_URI;

if (!DB_URI) {
  console.error("Missing MONGODB_URI in .env");
  process.exit(1);
}

async function seedAdmin() {
  try {
    await mongoose.connect(DB_URI);

    const adminEmail = "admin@portfolio.com";
    const plainAdminPassword = "AdminPassword123!";
    const hashedPassword = await bcrypt.hash(plainAdminPassword, 10);

    await User.findOneAndUpdate(
      { email: adminEmail },
      {
        name: "Admin",
        email: adminEmail,
        password: hashedPassword,
        role: "admin",
      },
      { upsert: true, new: true }
    );

    console.log("Admin user created in Portfolio.users!");
    console.log("Login email:", adminEmail);
    console.log("Login password:", plainAdminPassword);
  } catch (err) {
    console.error("Seed error:", err);
  } finally {
    await mongoose.disconnect();
  }
}

seedAdmin();