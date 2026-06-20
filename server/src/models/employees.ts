import { DataTypes } from "sequelize";
import db from "../common/mssql";
import AcademicQualifications from "./academic-qualifications";
import Experiences from "./experiences";
import Tasks from "./tasks";
import TimeSheets from "./timesheets";

const { sequelize, Sequelize } = db;

const Employees = sequelize.define(
  "Employees",
  {
    empId: {
      autoIncrement: true,
      primaryKey: true,
      type: DataTypes.INTEGER,
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
    employmentType: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    firstName: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    lastName: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    age: {
      type: DataTypes.VIRTUAL,
      get() {
        const dob = this.get("dob") as Date;
        if (!dob) return null;
        return Math.floor(
          new Date().getFullYear() - new Date(dob).getFullYear()
        );
      },
    },
    gender: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    dob: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    contactNumber: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        isNumeric: true,
        len: [10, 10],
      },
    },
    emailId: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        isEmail: true,
      },
    },
    bloodGroup: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    aadhaarNumber: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        isNumeric: true,
        len: [12, 12],
      },
    },
    panNumber: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    fatherName: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    motherName: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    fatherContactNumber: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        isNumeric: true,
        len: [10, 10],
      },
    },
    motherContactNumber: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        isNumeric: true,
        len: [10, 10],
      },
    },
    religion: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    community: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    motherTongue: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    maritalStatus: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    addressLine1: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    addressLine2: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    city: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    pincode: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    department: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    designation: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    dateOfJoining: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    bankAccountNumber: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        isNumeric: true,
      },
    },
    bankAccountHolderName: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    bankAccountIFSCCode: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    createdAt: {
      type: DataTypes.DATE,
      defaultValue: Sequelize.literal("CURRENT_TIMESTAMP"),
    },
    updatedAt: {
      type: DataTypes.DATE,
      defaultValue: Sequelize.literal("CURRENT_TIMESTAMP"),
    },
    profilePhoto: {
      type: DataTypes.STRING,
      allowNull: true,
    },
  },
  {
    modelName: "Employees",
    tableName: "Employees",
  }
);

Employees.hasMany(AcademicQualifications, {
  foreignKey: {
    allowNull: false,
    name: "employeeId",
  },
  onDelete: "CASCADE",
  as: "academicInfo",
});
AcademicQualifications.belongsTo(Employees, { foreignKey: "employeeId" });

Employees.hasMany(Experiences, {
  foreignKey: {
    allowNull: false,
    name: "employeeId",
  },
  onDelete: "CASCADE",
  as: "experiences",
});

Experiences.belongsTo(Employees, { foreignKey: "employeeId" });

Employees.prototype.toJSON = function () {
  const values = this.get();

  const formattedObject = Object.entries(values)
    .filter(([x]) => x !== "age")
    .reduce((acc, [key, value]) => {
      acc[key] = value;
      if (key === "dob") {
        acc["age"] = values.age;
      }
      return acc;
    }, {});
  return formattedObject;
};

export default Employees;
