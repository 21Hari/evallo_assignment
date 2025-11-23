const sequelize = require('../db');
const { DataTypes } = require('sequelize');

const Organisation = require('./organisation')(sequelize, DataTypes);
const User = require('./user')(sequelize, DataTypes);
const Employee = require('./employee')(sequelize, DataTypes);
const Team = require('./team')(sequelize, DataTypes);
const EmployeeTeam = require('./employeeTeam')(sequelize, DataTypes);
const Log = require('./log')(sequelize, DataTypes);

// associations
Organisation.hasMany(User, { foreignKey: 'organisation_id' });
User.belongsTo(Organisation, { foreignKey: 'organisation_id' });

Organisation.hasMany(Employee, { foreignKey: 'organisation_id' });
Employee.belongsTo(Organisation, { foreignKey: 'organisation_id' });

Organisation.hasMany(Team, { foreignKey: 'organisation_id' });
Team.belongsTo(Organisation, { foreignKey: 'organisation_id' });

Employee.belongsToMany(Team, { through: EmployeeTeam, foreignKey: 'employee_id' });
Team.belongsToMany(Employee, { through: EmployeeTeam, foreignKey: 'team_id' });

module.exports = {
  sequelize,
  Organisation, User, Employee, Team, EmployeeTeam, Log
};
