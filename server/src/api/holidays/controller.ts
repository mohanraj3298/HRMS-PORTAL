import { success } from "../../common/response";
import { requestValidator } from "../../common/utils/validators";
import {
    createHolidayService,
    deleteHolidayService,
    getAllHolidaysService,
    getHolidayByIdService,
    updateHolidayService,
} from "./service";

export const getAllHolidays = (req, res, next) => {
    getAllHolidaysService()
        .then(success(res, 200))
        .catch((err) => next(err));
};

export const getHolidayById = ({ params }, res, next) => {
    getHolidayByIdService(params.holidayId)
        .then(success(res, 200))
        .catch((err) => next(err));
};

export const createHoliday = ({ body }, res, next) => {
    createHolidayService(body)
        .then(success(res, 201))
        .catch((err) => next(err));
};

export const updateHoliday = (req, res, next) => {
    const { params, body } = req;
    if (requestValidator(req).message) {
        return next(requestValidator(req));
    }
    updateHolidayService(params.holidayId, body)
        .then(success(res, 200))
        .catch((err) => next(err));
};

export const deleteHoliday = ({ params }, res, next) => {
    deleteHolidayService(params.holidayId)
        .then(success(res, 200))
        .catch((err) => next(err));
};
