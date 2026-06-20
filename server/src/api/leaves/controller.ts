import { success } from "../../common/response";
import { requestValidator } from "../../common/utils/validators";
import {
  createLeaveService,
  deleteLeaveService,
  getAllLeavesWithSearchService,
  getLeaveByIdService,
  getLeavesByEmployeeIdService,
  updateLeaveService,
} from "./service";

export const getAllLeaves = ({ query }, res, next) => {
  getAllLeavesWithSearchService(query)
    .then(success(res, 200))
    .catch((err) => next(err));
};

export const getLeaveById = ({ params }, res, next) => {
  getLeaveByIdService(params.leaveId)
    .then(success(res, 200))
    .catch((err) => next(err));
};

export const createLeave = ({ body }, res, next) =>
  createLeaveService(body)
    .then(success(res, 201))
    .catch((err) => next(err));

export const updateLeave = (req, res, next) => {
  const { params, body } = req;
  if (requestValidator(req).message) {
    return next(requestValidator(req));
  }
  updateLeaveService(params.leaveId, body)
    .then(success(res, 200))
    .catch((err) => next(err));
};

export const deleteLeave = ({ params }, res, next) =>
  deleteLeaveService(params.leaveId)
    .then(success(res, 200))
    .catch((err) => next(err));

export const getLeavesByEmployeeId = ({ params }, res, next) => {
  getLeavesByEmployeeIdService(params.employeeId)
    .then(success(res, 200))
    .catch((err) => next(err));
};
