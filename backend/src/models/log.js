module.exports = (sequelize, DataTypes) => {
  return sequelize.define('Log', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    organisation_id: { type: DataTypes.INTEGER },
    user_id: { type: DataTypes.INTEGER },
    action: { type: DataTypes.STRING },
    meta: { type: DataTypes.JSONB },
    timestamp: { type: DataTypes.DATE, defaultValue: DataTypes.NOW }
  }, { tableName: 'logs', timestamps: false });
};