
const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/db");
const User = require("./user");

const Task = sequelize.define(
  "Task",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },

    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },

    priority: {
      type: DataTypes.ENUM("Low", "Medium", "High"),
      defaultValue: "Medium",
    },

    status: {
      type: DataTypes.ENUM("Pending", "In Progress", "Done"),
      defaultValue: "Pending",
    },

    userId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "Users", // Sequelize auto-pluralizes
        key: "id",
      },
    },
  },
  {
    timestamps: true,
  }
);

// Associations
User.hasMany(Task, { foreignKey: "userId", onDelete: "CASCADE" });
Task.belongsTo(User, { foreignKey: "userId" });

module.exports = Task;
