import Qualification from '../models/qualification.model.js';

function parseCompletionDate(value) {
  if (!value) return new Date();
  if (value instanceof Date && !Number.isNaN(value.getTime())) return value;

  const str = String(value).trim();
  const direct = new Date(str);
  if (!Number.isNaN(direct.getTime())) return direct;

  // Handle strings like "2024 - Present" or "2024 - 2026" by pulling a 4-digit year
  const yearMatch = str.match(/\b(19|20)\d{2}\b/);
  if (yearMatch) {
    return new Date(`${yearMatch[0]}-01-01T00:00:00.000Z`);
  }

  return new Date();
}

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
    const body = req.body || {};
    const title = body.title || body.degree || "Qualification";
    const institution = body.institution || "";
    const dates = body.dates || "";

    const payload = {
      title,
      firstname: body.firstname || "Amandeep",
      lastname: body.lastname || "Singh",
      email: body.email || "admin@portfolio.com",
      completion: parseCompletionDate(body.completion || dates),
      description:
        body.description ||
        [institution, dates].filter(Boolean).join(" — ") ||
        title,
    };

    const newQual = new Qualification(payload);
    const saved = await newQual.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(500).json({ message: err.message || "Error creating qualification." });
  }
};

export const update = async (req, res) => {
  try {
    const body = req.body || {};
    const updates = { ...body };
    if (updates.completion !== undefined) {
      updates.completion = parseCompletionDate(updates.completion);
    }

    const updated = await Qualification.findByIdAndUpdate(req.params.id, updates, {
      returnDocument: 'after',
      runValidators: true,
    });
    if (!updated) return res.status(404).json({ message: "Qualification not found for update." });
    res.json({ message: "Qualification updated successfully.", updated });
  } catch (err) {
    res.status(500).json({ message: err.message || "Error updating qualification." });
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