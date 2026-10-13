import User from '../models/user.model.js';

export const findAll = async (req, res) => {
  try {
    const data = await User.find();
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message || "Error retrieving users." });
  }
};

export const findOne = async (req, res) => {
  try {
    const data = await User.findById(req.params.id);
    if (!data) return res.status(404).json({ message: "User not found." });
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: "Error retrieving user." });
  }
};

export const create = async (req, res) => {
  try {
    const newUser = new User(req.body);
    const saved = await newUser.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(500).json({ message: err.message || "Error creating user." });
  }
};

export const update = async (req, res) => {
  try {
    const updated = await User.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ message: "User not found for update." });
    res.json({ message: "User updated successfully.", updated });
  } catch (err) {
    res.status(500).json({ message: "Error updating user." });
  }
};

export const deleteUser = async (req, res) => {
  try {
    const deleted = await User.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "User not found for deletion." });
    res.json({ message: "User deleted successfully." });
  } catch (err) {
    res.status(500).json({ message: "Error deleting user." });
  }
};

export const deleteAll = async (req, res) => {
  try {
    const data = await User.deleteMany({});
    res.json({ message: `${data.deletedCount} users deleted successfully.` });
  } catch (err) {
    res.status(500).json({ message: err.message || "Error deleting all users." });
  }
};