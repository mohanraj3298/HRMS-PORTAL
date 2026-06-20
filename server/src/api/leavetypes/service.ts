import { notFoundError } from "../../common/response";
import LeaveTypes from "../../models/leavetypes";

export const getAllLeaveTypesService = () => {
  return new Promise((resolve, reject) => {
    LeaveTypes.findAll({}).then(resolve).catch(reject);
  });
};

export const getLeaveTypeByIdService = (typeId) => {
  return new Promise((resolve, reject) => {
    LeaveTypes.findByPk(typeId)
      .then((data) => {
        if (!data) {
          return notFoundError(reject, "Leave type not found");
        }
        resolve(data);
      })
      .catch(reject);
  });
};

export const createLeaveTypeService = (addData) => {
  return new Promise((resolve, reject) => {
    addData.leaveType = addData?.leaveType?.toUpperCase();
    LeaveTypes.findOne({
      where: {
        leaveType: addData.leaveType,
      },
    })
      .then((data) => {
        if (data) {
          return reject({ message: "Leave type is already exists" });
        }
        return LeaveTypes.create(addData).then(resolve).catch(reject);
      })
      .catch(reject);
  });
};

export const updateLeaveTypeService = (typeId, updateData) => {
  return new Promise((resolve, reject) => {
    LeaveTypes.findOne({
      where: {
        id: typeId,
      },
    })
      .then((data) => {
        if (!data) {
          return notFoundError(reject, "Leave type not found");
        }
        updateData.leaveType = updateData?.leaveType?.toUpperCase();
        return data.update(updateData);
      })
      .then(() => resolve({ message: "Leave type updated successfully" }))
      .catch((err) =>
        reject({
          message:
            (err.name == "SequelizeUniqueConstraintError" &&
              "Leave type must be unique") ||
            err,
        })
      );
  });
};

export const deleteLeaveTypeService = (typeId) => {
  return new Promise((resolve, reject) => {
    LeaveTypes.findByPk(typeId)
      .then((data) => {
        if (!data) {
          return notFoundError(reject, "Leave type not found");
        }
        data.destroy();
        resolve({ message: "Leave type deleted successfully" });
      })
      .catch(reject);
  });
};
