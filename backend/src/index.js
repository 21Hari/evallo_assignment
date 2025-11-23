const express = require('express');
require('dotenv').config();
const app = express();
const sequelize = require('./db');
const { Organisation, User } = require('./models');
const authRoutes = require('./routes/auth');
const empRoutes = require('./routes/employees');
const teamRoutes = require('./routes/teams');
const logRoutes = require('./routes/logs');

app.use(express.json());
app.use('/api/auth', authRoutes);
app.use('/api/employees', empRoutes);
app.use('/api/teams', teamRoutes);
app.use('/api/logs', logRoutes);

const PORT = process.env.PORT || 5000;

async function start() {
  try {
    await sequelize.authenticate();
    // sync all models
    await sequelize.sync();
    console.log('DB connected, models synced.');
    // seed a default org+user if none exists
    const orgCount = await Organisation.count();
    if (orgCount === 0) {
      const org = await Organisation.create({ name: 'Demo Organisation' });
      const bcrypt = require('bcrypt');
      const { User } = require('./models');
      const pw = await bcrypt.hash('admin123', 10);
      await User.create({ organisation_id: org.id, email: 'admin@demo.com', name: 'Admin', password_hash: pw });
      console.log('Seeded demo organisation and admin@demo.com / admin123');
    }
    app.listen(PORT, () => console.log('Server running on port', PORT));
  } catch (e) {
    console.error('Failed to start', e);
    process.exit(1);
  }
}

start();
