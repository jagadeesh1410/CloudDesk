import jwt from 'jsonwebtoken';
import User from '../models/User.js';

import {
  setAuthCookie,
  clearAuthCookie
} from '../utils/authCookies.js';

// Generate JWT authentication token
function signToken(user) {
  return jwt.sign(
    { sub: user._id.toString() },
    process.env.JWT_SECRET,
    {
      expiresIn: process.env.JWT_EXPIRES_IN || '1d'
    }
  );
}

// Return only public user information
function publicUser(user) {
  return {
    id: user._id,
    name: user.name,
    email: user.email,
    createdAt: user.createdAt
  };
}

// Register a new user
export async function register(req, res) {
  const { name, email, password } = req.body;

  const normalizedEmail = email.toLowerCase().trim();

  const existingUser = await User.exists({
    email: normalizedEmail
  });

  if (existingUser) {
    return res.status(409).json({
      success: false,
      message: 'An account with this email already exists'
    });
  }

  const user = await User.create({
    name: name.trim(),
    email: normalizedEmail,
    password
  });

  const token = signToken(user);

  setAuthCookie(res, token);

  return res.status(201).json({
    success: true,
    message: 'Registration successful',
    data: {
      user: publicUser(user)
    }
  });
}

// Authenticate an existing user
export async function login(req, res) {
  const { email, password } = req.body;

  const normalizedEmail = email.toLowerCase().trim();

  const user = await User.findOne({
    email: normalizedEmail
  }).select('+password');

  if (!user || !(await user.comparePassword(password))) {
    return res.status(401).json({
      success: false,
      message: 'Invalid email or password'
    });
  }

  const token = signToken(user);

  setAuthCookie(res, token);

  return res.status(200).json({
    success: true,
    message: 'Login successful',
    data: {
      user: publicUser(user)
    }
  });
}

// Get authenticated user information
export async function me(req, res) {
  return res.status(200).json({
    success: true,
    message: 'Authenticated user',
    data: {
      user: publicUser(req.user)
    }
  });
}

// Logout authenticated user
export async function logout(req, res) {
  clearAuthCookie(res);

  return res.status(200).json({
    success: true,
    message: 'Logout successful',
    data: {}
  });
}

// Update user profile
export async function updateProfile(req, res) {
  const { name } = req.body;

  req.user.name = name.trim();

  await req.user.save();

  return res.status(200).json({
    success: true,
    message: 'Profile updated',
    data: {
      user: publicUser(req.user)
    }
  });
}