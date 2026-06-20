import { Op } from "sequelize";
import { notFoundError } from "../../common/response";
import Employees from "../../models/employees";
import TimeSheets from "../../models/timesheets";

const notFoundMessage = "TimeSheet not found";

export const getAllTimeSheetsService = async (query) => {
  const { date, sortBy, sortOrder } = query;
  const dates = date
    ? date.split("-").map((x) => new Date(x.trim()).setHours(23, 59, 59, 999))
    : [];
  const filter = {
    [Op.and]:
      (dates[0] &&
        dates[1] && [
          { createdAt: { [Op.gte]: dates[0] } },
          { createdAt: { [Op.lte]: dates[1] } },
        ]) ||
      [],
  };

  return new Promise((resolve, reject) => {
    TimeSheets.findAll({
      where: filter,
      order: [[sortBy || "createdAt", sortOrder || "DESC"]],
      include: {
        model: Employees,
        attributes: ["firstName", "lastName"],
      },
    })
      .then(resolve)
      .catch(reject);
  });
};

export const getTimeSheetByIdService = (timeSheetId) => {
  return new Promise((resolve, reject) => {
    TimeSheets.findByPk(timeSheetId)
      .then((data) => {
        if (!data) {
          return notFoundError(reject, notFoundMessage);
        }
        resolve(data);
      })
      .catch(reject);
  });
};

export const createTimeSheetService = (data) => {
  return new Promise((resolve, reject) => {
    TimeSheets.create(data).then(resolve).catch(reject);
  });
};

export const updateTimeSheetService = (timeSheetId, updateData) => {
  return new Promise((resolve, reject) => {
    TimeSheets.findByPk(timeSheetId)
      .then((data) => {
        if (!data) {
          return notFoundError(reject, notFoundMessage);
        }
        data.update(updateData);
        resolve({ message: "TimeSheet updated successfully" });
      })
      .catch(reject);
  });
};

export const deleteTimeSheetService = (timeSheetId) => {
  return new Promise((resolve, reject) => {
    TimeSheets.findByPk(timeSheetId)
      .then((data) => {
        if (!data) {
          return notFoundError(reject, notFoundMessage);
        }
        data.destroy();
        resolve({ message: "TimeSheet deleted successfully" });
      })
      .catch(reject);
  });
};
