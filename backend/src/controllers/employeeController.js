const { Employee, Log, Team, EmployeeTeam } = require('../models');

async function listEmployees(req, res) {
  const orgId = req.user.orgId;
  const employees = await Employee.findAll({ where: { organisation_id: orgId }, include: [ { model: Team, through: { attributes: [] } } ] });
  return res.json(employees);
}

async function getEmployee(req, res) {
  const id = req.params.id;
  const orgId = req.user.orgId;
  const emp = await Employee.findOne({ where: { id, organisation_id: orgId }, include: [ { model: Team, through: { attributes: [] } } ] });
  if (!emp) return res.status(404).json({ message: 'Not found' });
  return res.json(emp);
}

async function createEmployee(req, res) {
  const orgId = req.user.orgId;
  const { first_name, last_name, email, phone } = req.body;
  const emp = await Employee.create({ organisation_id: orgId, first_name, last_name, email, phone });
  await Log.create({ organisation_id: orgId, user_id: req.user.userId, action: 'employee_created', meta: { employeeId: emp.id } });
  return res.status(201).json(emp);
}

async function updateEmployee(req, res) {
  const orgId = req.user.orgId;
  const id = req.params.id;
  const emp = await Employee.findOne({ where: { id, organisation_id: orgId } });
  if (!emp) return res.status(404).json({ message: 'Not found' });
  await emp.update(req.body);
  await Log.create({ organisation_id: orgId, user_id: req.user.userId, action: 'employee_updated', meta: { employeeId: emp.id } });
  return res.json(emp);
}

async function deleteEmployee(req, res) {
  const orgId = req.user.orgId;
  const id = req.params.id;
  const emp = await Employee.findOne({ where: { id, organisation_id: orgId } });
  if (!emp) return res.status(404).json({ message: 'Not found' });
  await emp.destroy();
  await Log.create({ organisation_id: orgId, user_id: req.user.userId, action: 'employee_deleted', meta: { employeeId: id } });
  return res.json({ message: 'deleted' });
}

module.exports = { listEmployees, getEmployee, createEmployee, updateEmployee, deleteEmployee };
