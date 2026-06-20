import { FindOptions, IncludeOptions } from "sequelize";
import db from "../../common/mssql";
import { notFoundError } from "../../common/response";
import AcademicQualifications from "../../models/academic-qualifications";
import Employees from "../../models/employees";
import Experiences from "../../models/experiences";

const notFoundMessage = "EmployeeId not found";

const includeModels = [
  {
    model: Experiences,
    as: "experiences",
    attributes: [
      "companyName",
      "jobTitle",
      "employmentType",
      "startDate",
      "endDate",
      "yearOfExperience",
      "documents",
    ],
  },
  {
    model: AcademicQualifications,
    as: "academicInfo",
    attributes: [
      "courseName",
      "courseType",
      "yearOfPassing",
      "educationalInstitution",
      "overallPercentage",
      "documents",
    ],
  },
] as IncludeOptions;

export const getAllEmployeesService = (query) => {
  const { sortBy, sortOrder, limit, offset } = query;
  const filterQuery = {
    limit: Number(limit),
    offset: Number(offset) || 0,
    order: [[sortBy || "createdAt", sortOrder || "ASC"]],
    include: includeModels,
  } as FindOptions;
  return new Promise((resolve, reject) => {
    Employees.count()
      .then((totalCount) => {
        Employees.findAll(filterQuery)
          .then((employees) => {
            resolve({ rows: employees, count: totalCount });
          })
          .catch(reject);
      })
      .catch(reject);
  });
};

export const getEmployeeByIdService = (empId) => {
  return new Promise((resolve, reject) => {
    Employees.findByPk(empId, { include: includeModels })
      .then((data) => {
        if (!data) {
          return notFoundError(reject, notFoundMessage);
        }
        resolve(data);
      })
      .catch(reject);
  });
};

export const createEmployeeService = (newEmployee) => {
  return new Promise((resolve, reject) => {
    Employees.create(newEmployee, { include: includeModels })
      .then(resolve)
      .catch(reject);
  });
};

export const updateEmployeeService = (empId, updateData) => {
  return new Promise((resolve, reject) => {
    updateData.updatedAt = new Date().toISOString();
    Employees.findByPk(empId, { include: includeModels })
      .then(async (data) => {
        if (!data) {
          return notFoundError(reject, notFoundMessage);
        }
        await db.sequelize.transaction(async (t) => {
          await Experiences.destroy({
            where: { employeeId: empId },
            transaction: t,
          });
          await Experiences.bulkCreate(
            updateData.experiences.map((exp) => ({
              ...exp,
              employeeId: empId,
            })),
            { transaction: t }
          );
          await AcademicQualifications.destroy({
            where: { employeeId: empId },
            transaction: t,
          });
          await AcademicQualifications.bulkCreate(
            updateData.academicInfo.map((academic) => ({
              ...academic,
              employeeId: empId,
            })),
            { transaction: t }
          );
          await data.update(updateData, { transaction: t });
        });
      })
      .then(() => resolve({ message: "Employee updated successfully" }))
      .catch(reject);
  });
};

export const deleteEmployeeService = (empId) => {
  return new Promise((resolve, reject) => {
    Employees.findByPk(empId, { include: includeModels })
      .then((data) => {
        if (!data) {
          return notFoundError(reject, notFoundMessage);
        }
        data?.destroy();
      })
      .then(() => resolve({ message: "Employee deleted successfully" }))
      .catch(reject);
  });
};

export const getEmployeeByEmailService = (emailId) => {
  return new Promise((resolve, reject) => {
    Employees.findOne({ where: { emailId }, include: includeModels })
      .then((data) => {
        if (!data) {
          return notFoundError(
            reject,
            "Employee not found for provided emailId"
          );
        }
        resolve(data);
      })
      .catch(reject);
  });
};
