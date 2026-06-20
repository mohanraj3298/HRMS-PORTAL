import { Op } from "sequelize";
import db from "../../common/mssql";
import { notFoundError } from "../../common/response";
import Tasks from "../../models/tasks";
import TimeSheets from "../../models/timesheets";

const notFoundMessage = "Task not found";

export const getAllTasksWithSearchService = (query) => {
  const { employeeId, status, projectId, offset, limit, sprintId } = query;

  const filter = Object.fromEntries(
    Object.entries({
      employeeId: employeeId && { [Op.in]: employeeId?.split(",").map(Number) },
      status: status && { [Op.in]: status?.split(",") },
      projectId: projectId && { [Op.in]: projectId?.split(",").map(String) },
      sprintId: sprintId && { [Op.in]: sprintId?.split(",").map(String) },
    }).filter(([_, value]) => value)
  );

  return new Promise((resolve, reject) => {
    Tasks.findAndCountAll({
      where: filter,
      offset: Number(offset) || 0,
      limit: Number(limit) || null,
    })
      .then(resolve)
      .catch(reject);
  });
};

export const getTaskByIdService = (taskId) => {
  return new Promise((resolve, reject) => {
    Tasks.findByPk(taskId)
      .then((data) => {
        if (!data) {
          return notFoundError(reject, notFoundMessage);
        }
        resolve(data);
      })
      .catch(reject);
  });
};

export const getTaskByEmployeeIdService = (employeeId) => {
  return new Promise((resolve, reject) => {
    Tasks.findAll({
      where: {
        employeeId: employeeId,
      },
    })
      .then((data) => {
        if (!data) {
          return notFoundError(reject, "Employee tasks not found");
        }
        resolve(data);
      })
      .catch(reject);
  });
};

export const createTaskService = (data) => {
  return new Promise((resolve, reject) => {
    Tasks.create(data).then(resolve).catch(reject);
  });
};

export const updateTaskService = (taskId, updateData) => {
  return new Promise((resolve, reject) => {
    if (updateData) {
      updateData.updatedAt = new Date().toISOString();
    }
    Tasks.findByPk(taskId)
      .then((data) => {
        if (!data) {
          return notFoundError(reject, notFoundMessage);
        }
        if (updateData.employeeId && data.status == "Not Assigned") {
          updateData.status = "Todo";
        }
        if (updateData.status == "Done") {
          updateData.completionDate = new Date().toISOString();
        }
        updateData.sprintId = updateData.sprintId ? updateData.sprintId : null;
        data?.update(updateData);
        resolve({ message: "Task updated successfully" });
      })
      .catch(reject);
  });
};

export const deleteTaskService = (taskId) => {
  return new Promise((resolve, reject) => {
    Tasks.findByPk(taskId)
      .then(async (data) => {
        if (!data) {
          return notFoundError(reject, notFoundMessage);
        }
        await db.sequelize.transaction(async (t) => {
          await TimeSheets.findAll({
            where: {
              taskId: taskId,
            },
            transaction: t,
          }).then(async (timeSheets: any) => {
            return Promise.all(
              timeSheets?.map((timeSheet) => {
                timeSheet.taskId = null;
                return timeSheet.save({
                  transaction: t,
                });
              })
            );
          });
          await data?.destroy({
            transaction: t,
          });
        });
        resolve({ message: "Task deleted successfully" });
      })
      .catch(reject);
  });
};
