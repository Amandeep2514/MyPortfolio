import Qualification from '../models/qualification.model.js';

export const findAll = async (req, res) => {
  try {
    const data = await Qualification.find();
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message || "Error retrieving qualifications." });
  }
};

export const findOne = async (req, res) => {
  try {
    const data = await Qualification.findById(req.params.id);
    if (!data) return res.status(404).json({ message: "Qualification not found." });
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: "Error retrieving qualification." });
  }
};

export const create = async (req, res) => {
  try {
    const newQual = new Qualification(req.body);
    const saved = await newQual.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(500).json({ message: err.message || "Error creating qualification." });
  }
};

export const update = async (req, res) => {
  try {
    const updated = await Qualification.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ message: "Qualification not found for update." });
    res.json({ message: "Qualification updated successfully.", updated });
  } catch (err) {
    res.status(500).json({ message: "Error updating qualification." });
  }
};

export const deleteQualification = async (req, res) => {
  try {
    const deleted = await Qualification.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Qualification not found for deletion." });
    res.json({ message: "Qualification deleted successfully." });
  } catch (err) {
    res.status(500).json({ message: "Error deleting qualification." });
  }
};

export const deleteAll = async (req, res) => {
  try {
    const data = await Qualification.deleteMany({});
    res.json({ message: `${data.deletedCount} qualifications deleted successfully.` });
  } catch (err) {
    res.status(500).json({ message: err.message || "Error deleting all qualifications." });
  }
};