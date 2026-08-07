import { Router } from 'express';
import jwt from 'jsonwebtoken';
import { config } from '../config/env';

const router = Router();

// POST /api/auth/login
router.post('/login', (req, res) => {
  const { email, password } = req.body;

  // Demo credentials validation: admin@guideeye.edu / admin123
  if (email === 'admin@guideeye.edu' && password === 'admin123') {
    const user = {
      id: 'usr_admin_1',
      email: 'admin@guideeye.edu',
      name: 'Campus Admin',
      role: 'superadmin',
    };

    const token = jwt.sign(user, config.jwtSecret, { expiresIn: '24h' });

    return res.json({
      message: 'Login successful',
      token,
      user,
    });
  }

  return res.status(401).json({ error: 'Invalid credentials. Use admin@guideeye.edu / admin123' });
});

// GET /api/auth/me
router.get('/me', (req, res) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'No token provided' });
  }

  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, config.jwtSecret);
    return res.json({ user: decoded });
  } catch (err) {
    return res.status(401).json({ error: 'Invalid or expired token' });
  }
});

export default router;
