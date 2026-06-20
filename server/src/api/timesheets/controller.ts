import { success } from "../../common/response";
import {
  createTimeSheetService,
  deleteTimeSheetService,
  getAllTimeSheetsService,
  getTimeSheetByIdService,
  updateTimeSheetService,
} from "./service";

export const getAllTimeSheets = (req, res, next) =>
  getAllTimeSheetsService(req.query)
    .then(success(res, 200))
    .catch((err) => next(err));

export const getTimeSheetById = ({ params }, res, next) =>
  getTimeSheetByIdService(params.timeSheetId)
    .then(success(res, 200))
    .catch((err) => next(err));

export const createTimeSheet = ({ body }, res, next) =>
  createTimeSheetService(body)
    .then(success(res, 200))
    .catch((err) => next(err));

export const updateTimeSheet = ({ params, body }, res, next) =>
  updateTimeSheetService(params.timeSheetId, body)
    .then(success(res, 200))
    .catch((err) => next(err));

export const deleteTimeSheet = ({ params }, res, next) =>
  deleteTimeSheetService(params.timeSheetId)
    .then(success(res, 200))
    .catch((err) => next(err));
