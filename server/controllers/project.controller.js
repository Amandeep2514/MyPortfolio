import Project from '../models/project.model.js';

export const findAll = async (req, res) => {
  try {
    const data = await Project.find();
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message || "Error retrieving projects." });
  }
};

export const findOne = async (req, res) => {
  try {
    const data = await Project.findById(req.params.id);
    if (!data) return res.status(404).json({ message: "Project not found." });
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: "Error retrieving project." });
  }
};

export const create = async (req, res) => {
  try {
    const newProject = new Project(req.body);
    const saved = await newProject.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(500).json({ message: err.message || "Error creating project." });
  }
};

export const update = async (req, res) => {
  try {
    const updated = await Project.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ message: "Project not found for update." });
    res.json({ message: "Project updated successfully.", updated });
  } catch (err) {
    res.status(500).json({ message: "Error updating project." });
  }
};

export const deleteProject = async (req, res) => {
  try {
    const deleted = await Project.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Project not found for deletion." });
    res.json({ message: "Project deleted successfully." });
  } catch (err) {
    res.status(500).json({ message: "Error deleting project." });
  }
};

export const deleteAll = async (req, res) => {
  try {
    const data = await Project.deleteMany({});
    res.json({ message: `${data.deletedCount} projects deleted successfully.` });
  } catch (err) {
    res.status(500).json({ message: err.message || "Error deleting all projects." });
  }
};