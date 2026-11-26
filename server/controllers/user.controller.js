import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/user.model.js';

const JWT_SECRET = process.env.JWT_SECRET || 'your_secret_key_here';

export const signup = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const normalizedEmail = email?.trim().toLowerCase();

    const existingUser = await User.findOne({ email: normalizedEmail });
    if (existingUser) {
      return res.status(409).json({ message: 'Email is already registered.' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const saved = await User.create({
      name: name?.trim(),
      email: normalizedEmail,
      password: hashedPassword,
      role: 'user'
    });

    return res.status(201).json({
      message: 'Signed up successfully!',
      user: {
        id: saved._id,
        name: saved.name,
        email: saved.email,
        role: saved.role
      }
    });
  } catch (err) {
    return res.status(500).json({ message: err.message || 'Error during signup.' });
  }
};

export const signin = async (req, res) => {
  try {
    const { email, password } = req.body;
    const normalizedEmail = email?.trim().toLowerCase();

    const user = await User.findOne({ email: normalizedEmail });
    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid credentials.' });
    }

    const role = user.role || 'user';
    const token = jwt.sign({ id: user._id, role }, JWT_SECRET, { expiresIn: '1h' });

    res.cookie('t', token, {
      httpOnly: true,
      sameSite: 'lax',
      maxAge: 60 * 60 * 1000
    });

    return res.json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role
      }
    });
  } catch (err) {
    return res.status(500).json({ message: 'Error during signin.' });
  }
};

export const signout = (req, res) => {
  res.clearCookie('t');
  return res.json({ message: 'Signed out successfully!' });
};

export const findAll = async (req, res) => {
  try {
    const users = await User.find().select('-password');
    return res.json(users);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

export const findOne = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }
    return res.json(user);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

export const update = async (req, res) => {
  try {
    const updated = await User.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).select('-password');

    if (!updated) {
      return res.status(404).json({ message: 'User not found.' });
    }
    return res.json(updated);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

export const deleteUser = async (req, res) => {
  try {
    const deleted = await User.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: 'User not found.' });
    }
    return res.json({ message: 'User deleted successfully.' });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

export const deleteAll = async (req, res) => {
  try {
    await User.deleteMany({});
    return res.json({ message: 'All users deleted.' });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};