const { DataTypes } = require('sequelize');
const sequelize = require('../config/dataBase');

const Paciente = sequelize.define('Paciente', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  dni: { type: DataTypes.STRING, allowNull: true },
  nombre: { type: DataTypes.STRING, allowNull: true },
  apellido: { type: DataTypes.STRING, allowNull: true },
  telefono: { type: DataTypes.STRING, allowNull: true },
  direccion: { type: DataTypes.STRING, allowNull: true },
  edad: {
    type: DataTypes.INTEGER,
    allowNull: true,
  },
  peso: {
    type: DataTypes.INTEGER,
    allowNull: true,
  },
  altura: {
    type: DataTypes.DECIMAL(11, 2),
    allowNull: true,
  },
  sexo: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  historial: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
}, {
  tableName: 'pacientes',
  timestamps: false,
});

module.exports = Paciente;
