import { success } from "../../common/response";
import {
  createEmployeeService,
  deleteEmployeeService,
  getAllEmployeesService,
  getEmployeeByEmailService,
  getEmployeeByIdService,
  updateEmployeeService,
} from "./service";

export const getAllEmployees = (req, res, next) => {
  getAllEmployeesService(req.query)
    .then(success(res, 200))
    .catch((err) => next(err));
};

export const getEmployeeById = ({ params }, res, next) =>
  getEmployeeByIdService(params.empId)
    .then(success(res, 200))
    .catch((err) => next(err));

export const createEmployee = ({ body }, res, next) =>
  createEmployeeService(body)
    .then(success(res, 201))
    .catch((err) => next(err));

export const updateEmployee = ({ params, body }, res, next) =>
  updateEmployeeService(params.empId, body)
    .then(success(res, 200))
    .catch((err) => next(err));

export const deleteEmployee = ({ params }, res, next) =>
  deleteEmployeeService(params.empId)
    .then(success(res, 200))
    .catch((err) => next(err));

export const getEmployeeByEmail = ({ params }, res, next) => {
  getEmployeeByEmailService(params.emailId)
    .then(success(res, 200))
    .catch((err) => next(err));
};
