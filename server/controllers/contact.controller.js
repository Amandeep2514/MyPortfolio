import Contact from '../models/contact.model.js';

function normalizeContactPayload(body = {}) {
  let firstname = body.firstname || body.firstName || '';
  let lastname = body.lastname || body.lastName || '';

  if ((!firstname || !lastname) && body.name) {
    const parts = String(body.name).trim().split(/\s+/);
    if (!firstname && parts.length > 0) {
      firstname = parts[0];
    }
    if (!lastname && parts.length > 1) {
      lastname = parts.slice(1).join(' ');
    }
  }

  return {
    firstname: (firstname || 'Visitor').trim(),
    lastname: (lastname || 'Inquiry').trim(),
    email: (body.email || 'no-reply@example.com').trim(),
  };
}

// Retrieve all contacts
export const findAll = async (req, res) => {
  try {
    const data = await Contact.find();
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message || "Error retrieving contacts." });
  }
};

// Find a single contact by ID
export const findOne = async (req, res) => {
  try {
    const data = await Contact.findById(req.params.id);
    if (!data) return res.status(404).json({ message: "Contact not found." });
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: "Error retrieving contact." });
  }
};

// Create a new contact
export const create = async (req, res) => {
  try {
    const payload = normalizeContactPayload(req.body);
    const newContact = new Contact(payload);
    const saved = await newContact.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(500).json({ message: err.message || "Error creating contact." });
  }
};

// Update a contact by ID
export const update = async (req, res) => {
  try {
    const hasNameFields =
      req.body?.firstname !== undefined ||
      req.body?.firstName !== undefined ||
      req.body?.lastname !== undefined ||
      req.body?.lastName !== undefined ||
      req.body?.name !== undefined;

    const updates = hasNameFields
      ? { ...req.body, ...normalizeContactPayload(req.body) }
      : req.body;

    const updated = await Contact.findByIdAndUpdate(req.params.id, updates, {
      returnDocument: 'after',
      runValidators: true,
    });
    if (!updated) return res.status(404).json({ message: "Contact not found for update." });
    res.json({ message: "Contact updated successfully.", updated });
  } catch (err) {
    res.status(500).json({ message: err.message || "Error updating contact." });
  }
};

// Delete a contact by ID
export const deleteContact = async (req, res) => {
  try {
    const deleted = await Contact.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Contact not found for deletion." });
    res.json({ message: "Contact deleted successfully." });
  } catch (err) {
    res.status(500).json({ message: "Error deleting contact." });
  }
};

// Delete all contacts
export const deleteAll = async (req, res) => {
  try {
    const data = await Contact.deleteMany({});
    res.json({ message: `${data.deletedCount} contacts deleted successfully.` });
  } catch (err) {
    res.status(500).json({ message: err.message || "Error deleting all contacts." });
  }
};