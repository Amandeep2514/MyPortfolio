import Project from '../models/project.model.js';

function parseCompletionDate(value) {
  if (!value) return new Date();
  if (value instanceof Date && !Number.isNaN(value.getTime())) return value;

  const str = String(value).trim();
  const direct = new Date(str);
  if (!Number.isNaN(direct.getTime())) return direct;

  const yearMatch = str.match(/\b(19|20)\d{2}\b/);
  if (yearMatch) {
    return new Date(`${yearMatch[0]}-01-01T00:00:00.000Z`);
  }

  return new Date();
}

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
    const body = req.body || {};
    const title = body.title || body.name || "Untitled Project";
    const roleOrSummary = body.role || body.summary || body.technologies || "";
    const descriptionText = body.description || "";

    const combinedDescription =
      descriptionText && roleOrSummary
        ? `${descriptionText} (${roleOrSummary})`
        : descriptionText || roleOrSummary || title;

    const payload = {
      title,
      firstname: body.firstname || "Amandeep",
      lastname: body.lastname || "Singh",
      email: body.email || "admin@portfolio.com",
      completion: parseCompletionDate(body.completion || body.date || body.dates),
      description: combinedDescription,
    };

    const newProject = new Project(payload);
    const saved = await newProject.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(500).json({ message: err.message || "Error creating project." });
  }
};

export const update = async (req, res) => {
  try {
    const body = req.body || {};
    const updates = { ...body };
    if (updates.completion !== undefined) {
      updates.completion = parseCompletionDate(updates.completion);
    }

    const updated = await Project.findByIdAndUpdate(req.params.id, updates, {
      returnDocument: 'after',
      runValidators: true,
    });
    if (!updated) return res.status(404).json({ message: "Project not found for update." });
    res.json({ message: "Project updated successfully.", updated });
  } catch (err) {
    res.status(500).json({ message: err.message || "Error updating project." });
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