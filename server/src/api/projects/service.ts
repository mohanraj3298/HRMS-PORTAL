import { IncludeOptions } from "sequelize";
import { notFoundError } from "../../common/response";
import Projects from "../../models/projects";
import Sprints from "../../models/sprint";

const includeModel = [
  {
    model: Sprints,
    as: "sprints",
    attributes: [
      "sprintId",
      "daysCount",
      "startDate",
      "endDate",
      "status",
      "createdAt",
      "updatedAt",
    ],
  },
] as IncludeOptions;

const notFoundMessage = "Project not found";

export const getAllProjectsService = () => {
  return new Promise((resolve, reject) => {
    Projects.findAll({
      include: includeModel,
    })
      .then(resolve)
      .catch(reject);
  });
};

export const getProjectByIdService = (projectId) => {
  return new Promise((resolve, reject) => {
    Projects.findByPk(projectId, { include: includeModel })
      .then((data) => {
        if (!data) {
          return notFoundError(reject, notFoundMessage);
        }
        resolve(data);
      })
      .catch(reject);
  });
};

export const createProjectService = (data) => {
  return new Promise((resolve, reject) => {
    Projects.create(data, { include: includeModel })
      .then(resolve)
      .catch(reject);
  });
};

export const updateProjectService = (projectId, updateData) => {
  return new Promise((resolve, reject) => {
    Projects.findByPk(projectId, { include: includeModel })
      .then((data) => {
        if (!data) {
          return notFoundError(reject, notFoundMessage);
        }
        updateData.updatedAt = new Date().toISOString();
        data?.update(updateData);
        resolve({ message: "Project updated successfully" });
      })
      .catch(reject);
  });
};

export const deleteProjectService = (projectId) => {
  return new Promise((resolve, reject) => {
    Projects.findByPk(projectId, { include: includeModel })
      .then((data) => {
        if (!data) {
          return notFoundError(reject, notFoundMessage);
        }
        data?.destroy();
        resolve({ message: "Project deleted succesfully" });
      })
      .catch(reject);
  });
};
