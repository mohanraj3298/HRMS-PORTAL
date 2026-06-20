import { success } from "../../common/response";
import {
    createLeaveTypeService,
    deleteLeaveTypeService,
    getAllLeaveTypesService,
    getLeaveTypeByIdService,
    updateLeaveTypeService,
} from "./service";
import { requestValidator } from "../../common/utils/validators";

export const getAllLeaveTypes = (req, res, next) =>
    getAllLeaveTypesService()
        .then(success(res, 200))
        .catch((err) => next(err));

export const getLeaveTypeById = ({ params }, res, next) =>
    getLeaveTypeByIdService(params.typeId)
        .then(success(res, 200))
        .catch((err) => next(err));

export const createLeaveType = ({ body }, res, next) =>
    createLeaveTypeService(body)
        .then(success(res, 201))
        .catch((err) => next(err));

export const updateLeaveType = (req, res, next) => {
    const { params, body } = req;
    if (requestValidator(req).message) {
        return next(requestValidator(req));
    }
    updateLeaveTypeService(params.typeId, body)
        .then(success(res, 200))
        .catch((err) => next(err));
};

export const deleteLeaveType = ({ params }, res, next) =>
    deleteLeaveTypeService(params.typeId)
        .then(success(res, 200))
        .catch((err) => next(err));
