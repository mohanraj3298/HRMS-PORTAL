import { success } from "../../common/response";
import { requestValidator } from "../../common/utils/validators";
import {
    createProjectService,
    deleteProjectService,
    getAllProjectsService,
    getProjectByIdService,
    updateProjectService,
} from "./service";

export const getAllProjects = (req, res, next) =>
    getAllProjectsService()
        .then(success(res, 200))
        .catch((err) => next(err));

export const getProjectById = ({ params }, res, next) =>
    getProjectByIdService(params.projectId)
        .then(success(res, 200))
        .catch((err) => next(err));

export const createProject = ({ body }, res, next) =>
    createProjectService(body)
        .then(success(res, 201))
        .catch((err) => next(err));

export const updateProject = (req, res, next) => {
    const { params, body } = req;
    if (requestValidator(req).message) {
        return next(requestValidator(req));
    }
    updateProjectService(params.projectId, body)
        .then(success(res, 201))
        .catch((err) => next(err));
};

export const deleteProject = ({ params }, res, next) =>
    deleteProjectService(params.projectId)
        .then(success(res, 201))
        .catch((err) => next(err));
