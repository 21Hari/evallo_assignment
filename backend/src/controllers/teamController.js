const { Team, Log, Employee, EmployeeTeam } = require('../models');

async function listTeams(req, res) {
  const orgId = req.user.orgId;
  const teams = await Team.findAll({ where: { organisation_id: orgId }, include: [ { model: Employee, through: { attributes: [] } } ] });
  return res.json(teams);
}

async function createTeam(req, res) {
  const orgId = req.user.orgId;
  const { name, description } = req.body;
  const team = await Team.create({ organisation_id: orgId, name, description });
  await Log.create({ organisation_id: orgId, user_id: req.user.userId, action: 'team_created', meta: { teamId: team.id } });
  return res.status(201).json(team);
}

async function updateTeam(req, res) {
  const orgId = req.user.orgId;
  const id = req.params.id;
  const team = await Team.findOne({ where: { id, organisation_id: orgId } });
  if (!team) return res.status(404).json({ message: 'Not found' });
  await team.update(req.body);
  await Log.create({ organisation_id: orgId, user_id: req.user.userId, action: 'team_updated', meta: { teamId: id } });
  return res.json(team);
}

async function deleteTeam(req, res) {
  const orgId = req.user.orgId;
  const id = req.params.id;
  const team = await Team.findOne({ where: { id, organisation_id: orgId } });
  if (!team) return res.status(404).json({ message: 'Not found' });
  await team.destroy();
  await Log.create({ organisation_id: orgId, user_id: req.user.userId, action: 'team_deleted', meta: { teamId: id } });
  return res.json({ message: 'deleted' });
}

async function assign(req, res) {
  const orgId = req.user.orgId;
  const teamId = req.params.teamId;
  const { employeeId } = req.body;
  // validate existence
  const team = await Team.findOne({ where: { id: teamId, organisation_id: orgId } });
  const emp = await Employee.findOne({ where: { id: employeeId, organisation_id: orgId } });
  if (!team || !emp) return res.status(404).json({ message: 'Not found' });
  await EmployeeTeam.create({ team_id: team.id, employee_id: emp.id });
  await Log.create({ organisation_id: orgId, user_id: req.user.userId, action: 'assigned_employee_to_team', meta: { employeeId: emp.id, teamId: team.id } });
  return res.json({ message: 'assigned' });
}

async function unassign(req, res) {
  const orgId = req.user.orgId;
  const teamId = req.params.teamId;
  const { employeeId } = req.body;
  const removed = await EmployeeTeam.destroy({ where: { team_id: teamId, employee_id: employeeId } });
  await Log.create({ organisation_id: orgId, user_id: req.user.userId, action: 'unassigned_employee_from_team', meta: { employeeId, teamId } });
  return res.json({ message: 'unassigned', removed });
}

module.exports = { listTeams, createTeam, updateTeam, deleteTeam, assign, unassign };
