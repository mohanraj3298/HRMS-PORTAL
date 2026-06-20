import { success } from "../../common/response";
import { requestValidator } from "../../common/utils/validators";
import {
  createTaskService,
  deleteTaskService,
  getAllTasksWithSearchService,
  getTaskByEmployeeIdService,
  getTaskByIdService,
  updateTaskService,
} from "./service";

export const getAllTasks = (req, res, next) =>
  getAllTasksWithSearchService(req?.query)
    .then(success(res, 200))
    .catch((err) => next(err));

export const getTaskById = ({ params }, res, next) =>
  getTaskByIdService(params.taskId)
    .then(success(res, 200))
    .catch((err) => next(err));

export const getTaskByEmployeeId = ({ params }, res, next) =>
  getTaskByEmployeeIdService(params.employeeId)
    .then(success(res, 200))
    .catch((err) => next(err));

export const createTask = ({ body }, res, next) =>
  createTaskService(body)
    .then(success(res, 201))
    .catch((err) => next(err));

export const updateTask = (req, res, next) => {
  const { params, body } = req;
  if (requestValidator(req).message) {
    return next(requestValidator(req));
  }
  updateTaskService(params.taskId, body)
    .then(success(res, 200))
    .catch((err) => next(err));
};

export const deleteTask = ({ params }, res, next) =>
  deleteTaskService(params.taskId)
    .then(success(res, 200))
    .catch((err) => next(err));
