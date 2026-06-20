import { success } from "../../common/response";
import {
  createNewRecordService,
  deleteRecordService,
  getAllRecordService,
  getRecordByIdService,
  updateRecordService,
} from "./service";

export const getAllRecords = ({ query, searchCriteria }, res, next) =>
  getAllRecordService(query)
    .then(success(res, 200))
    .catch((err) => next(err));

export const getRecordById = ({ params }, res, next) =>
  getRecordByIdService(params.recordId)
    .then(success(res, 200))
    .catch((err) => next(err));

export const createNewRecord = ({ body }, res, next) =>
  createNewRecordService(body)
    .then(success(res, 201))
    .catch((err) => next(err));

export const updateRecord = ({ params, body }, res, next) =>
  updateRecordService(params.recordId, body)
    .then(success(res, 200))
    .catch((err) => next(err));

export const deleteRecord = ({ params }, res, next) =>
  deleteRecordService(params.recordId)
    .then(success(res, 200))
    .catch((err) => next(err));
