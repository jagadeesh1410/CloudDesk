import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import Incident from '../models/Incident.js';
import { setAuthCookie, clearAuthCookie } from '../utils/authCookies.js';

function signToken(user) {
  return jwt.sign({ sub: user._id.toString() }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '1d' });
}

function publicUser(user) {
  return { id: user._id, name: user.name, email: user.email, createdAt: user.createdAt };
}

export async function register(req, res) {
  const { name, email, password } = req.body;
  const normalizedEmail = email.toLowerCase().trim();
  if (await User.exists({ email: normalizedEmail })) {
    return res.status(409).json({ success: false, message: 'An account with this email already exists' });
  }
  const user = await User.create({ name: name.trim(), email: normalizedEmail, password });
  const token = signToken(user);
  setAuthCookie(res, token);
  res.status(201).json({ success: true, message: 'Registration successful', data: { user: publicUser(user) } });
}

export async function login(req, res) {
  const email = req.body.email.toLowerCase().trim();
  const user = await User.findOne({ email }).select('+password');
  if (!user || !(await user.comparePassword(req.body.password))) {
    return res.status(401).json({ success: false, message: 'Invalid email or password' });
  }
  setAuthCookie(res, signToken(user));
  res.json({ success: true, message: 'Login successful', data: { user: publicUser(user) } });
}

export async function me(req, res) {
  res.json({ success: true, message: 'Authenticated user', data: { user: publicUser(req.user) } });
}

export async function logout(req, res) {
  clearAuthCookie(res);
  res.json({ success: true, message: 'Logout successful', data: {} });
}

export async function updateProfile(req, res) {
  req.user.name = req.body.name.trim();
  await req.user.save();
  res.json({ success: true, message: 'Profile updated', data: { user: publicUser(req.user) } });
}
