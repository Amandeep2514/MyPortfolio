import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import User from "../models/user.model.js";

const JWT_SECRET = process.env.JWT_SECRET || "dev_jwt_secret_change_me";

export const signin = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: "Email and password are required." });
    }

    const user = await User.findOne({ email: email.toLowerCase().trim() });
    if (!user) {
      return res.status(401).json({ error: "Invalid email or password." });
    }

    const stored = user.password || user.hashed_password || "";
    const isMatch = stored.startsWith("$2")
      ? await bcrypt.compare(password, stored)
      : stored === password;

    if (!isMatch) {
      return res.status(401).json({ error: "Invalid email or password." });
    }

    const role = user.role || "user";
    const token = jwt.sign(
      { id: user._id, email: user.email, role },
      JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.cookie("token", token, { httpOnly: true, sameSite: "lax" });

    return res.status(200).json({
      token,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role,
      },
    });
  } catch (err) {
    return res.status(500).json({ error: "Sign in failed." });
  }
};

export const signout = (req, res) => {
  res.clearCookie("token");
  return res.status(200).json({ message: "Signed out successfully." });
};