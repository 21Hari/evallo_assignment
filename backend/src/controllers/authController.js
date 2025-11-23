const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { Organisation, User, Log } = require('../models');
require('dotenv').config();

async function register(req, res) {
  try {
    const { orgName, adminName, email, password } = req.body;
    if (!orgName || !email || !password) return res.status(400).json({ message: 'Missing fields' });
    const org = await Organisation.create({ name: orgName });
    const hash = await bcrypt.hash(password, 10);
    const user = await User.create({ organisation_id: org.id, email, name: adminName, password_hash: hash });
    const token = jwt.sign({ userId: user.id, orgId: org.id }, process.env.JWT_SECRET || 'secret', { expiresIn: '8h' });
    await Log.create({ organisation_id: org.id, user_id: user.id, action: 'organisation_created', meta: { orgId: org.id, userId: user.id } });
    return res.json({ token });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ message: 'Server error' });
  }
}

async function login(req, res) {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ where: { email } });
    if (!user) return res.status(401).json({ message: 'Invalid credentials' });
    const ok = await bcrypt.compare(password, user.password_hash);
    if (!ok) return res.status(401).json({ message: 'Invalid credentials' });
    const token = jwt.sign({ userId: user.id, orgId: user.organisation_id }, process.env.JWT_SECRET || 'secret', { expiresIn: '8h' });
    await Log.create({ organisation_id: user.organisation_id, user_id: user.id, action: 'user_logged_in', meta: { userId: user.id } });
    return res.json({ token });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ message: 'Server error' });
  }
}

module.exports = { register, login };
