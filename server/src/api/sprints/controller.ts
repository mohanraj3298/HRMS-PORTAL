import { success } from "../../common/response";
import { requestValidator } from "../../common/utils/validators";
import {
  createSprintService,
  deleteSprintService,
  getAllSprintService,
  getSprintByIdService,
  updateSprintService,
} from "./service";

export const getAllSprint = (req, res, next) =>
  getAllSprintService()
    .then(success(res, 200))
    .catch((err) => next(err));

export const getSprintById = ({ params }, res, next) =>
  getSprintByIdService(params.sprintId)
    .then(success(res, 200))
    .catch((err) => next(err));

export const createSprint = ({ body }, res, next) =>
  createSprintService(body)
    .then(success(res, 201))
    .catch((err) => next(err));

export const updateSprint = (req, res, next) => {
  const { params, body } = req;
  if (requestValidator(req).message) {
    return next(requestValidator(req));
  }
  updateSprintService(params.sprintId, body)
    .then(success(res, 200))
    .catch((err) => next(err));
};

export const deleteSprint = ({ params }, res, next) =>
  deleteSprintService(params.sprintId)
    .then(success(res, 200))
    .catch((err) => next(err));
