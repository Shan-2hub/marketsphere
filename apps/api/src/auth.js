import jwt from 'jsonwebtoken';
import { prisma } from './db.js';
export const signToken = user => {
  if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 24) throw new Error('JWT_SECRET must be configured (24+ chars)');
  return jwt.sign({ sub: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '8h' });
};
export async function auth(req, res, next) {
  try {
    const match = (req.headers.authorization || '').match(/^Bearer\\s+(.+)$/i);
    if (!match) return res.status(401).json({ error: 'Authentication required' });
    const claims = jwt.verify(match[1], process.env.JWT_SECRET);
    const user = await prisma.user.findUnique({ where: { id: claims.sub } });
    if (!user || !user.active) return res.status(401).json({ error: 'Invalid session' });
    req.user = user;
    return next();
  } catch { return res.status(401).json({ error: 'Invalid token' }); }
}
export const allow = (...roles) => (req, res, next) => roles.includes(req.user?.role) ? next() : res.status(403).json({ error: 'Forbidden' });
