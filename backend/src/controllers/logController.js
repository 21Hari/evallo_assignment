const { Log } = require('../models');

async function getLogs(req, res) {
  const orgId = req.user.orgId;
  const logs = await Log.findAll({ where: { organisation_id: orgId }, order: [['timestamp', 'DESC']] });
  return res.json(logs);
}

module.exports = { getLogs };
