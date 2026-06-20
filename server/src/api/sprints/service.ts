import db from "../../common/mssql";
import { notFoundError } from "../../common/response";
import Sprints from "../../models/sprint";
import Tasks from "../../models/tasks";

const notFoundMessage = "Sprint not found";

export const getAllSprintService = () => {
  return new Promise((resolve, reject) => {
    Sprints.findAll({}).then(resolve).catch(reject);
  });
};

export const getSprintByIdService = (sprintId) => {
  return new Promise((resolve, reject) => {
    Sprints.findByPk(sprintId)
      .then((data) => {
        if (!data) {
          return notFoundError(reject, notFoundMessage);
        }
        resolve(data);
      })
      .catch(reject);
  });
};

export const createSprintService = (data) => {
  return new Promise(async (resolve, reject) => {
    const projectId = data[0]?.projectId;
    const lastSprint: any = await Sprints.findOne({
      where: { projectId: projectId },
      order: [["sprintId", "DESC"]],
    });

    const getSprintId = (sequence: number) => {
      const newSprintId =
        Number(lastSprint?.sprintId.slice(-3) || 0) + (sequence + 1);
      return `${projectId}SP${newSprintId.toString().padStart(3, "0")}`;
    };

    const dataWithSprintId = data.map((x, i) => {
      x.sprintId = getSprintId(i);
      return x;
    });
    return Sprints.bulkCreate(dataWithSprintId).then(resolve).catch(reject);
  });
};

export const updateSprintService = (sprintId, updateData) => {
  return new Promise((resolve, reject) => {
    if (updateData) {
      updateData.updatedAt = new Date().toISOString();
    }

    updateData.endDate < new Date().getDate()
      ? (updateData.status = "Completed")
      : (updateData.status = "Started");

    Sprints.findByPk(sprintId)
      .then((data) => {
        if (!data) {
          return notFoundError(reject, notFoundMessage);
        }
        data?.update(updateData);
        resolve({ message: "Sprint updated successfully" });
      })
      .catch(reject);
  });
};

export const deleteSprintService = (sprintId) => {
  return new Promise((resolve, reject) => {
    Sprints.findByPk(sprintId)
      .then(async (data) => {
        if (!data) {
          return notFoundError(reject, notFoundMessage);
        }
        await db.sequelize.transaction(async (t) => {
          await Tasks.findAll({
            where: {
              sprintId: sprintId,
            },
            transaction: t,
          }).then(async (tasks) => {
            return Promise.all(
              tasks.map((task) => {
                task.sprintId = null;
                return task.save({
                  transaction: t,
                });
              })
            );
          });
          await data.destroy({
            transaction: t,
          });
        });
        resolve({ message: "Sprint deleted successfully" });
      })
      .catch(reject);
  });
};
