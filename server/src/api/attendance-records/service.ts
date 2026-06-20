import { Op } from "sequelize";
import { notFoundError } from "../../common/response";
import AttendanceRecords from "../../models/attendance-records";
import Employees from "../../models/employees";
import Leaves from "../../models/leaves";
import { createLeaveService } from "../leaves/service";

export const getAllRecordService = (query) => {
  const {
    employeeId,
    dateFrom,
    dateTo,
    status,
    sortBy,
    sortOrder,
    limit,
    offset,
  } = query;
  const filterQuery = Object.fromEntries(
    Object.entries({
      employeeId: employeeId && { [Op.in]: employeeId?.split(",").map(Number) },
      date: {
        [Op.and]: [
          dateFrom && { [Op.gte]: new Date(dateFrom) },
          dateTo && { [Op.lte]: new Date(dateTo) },
        ].filter(Boolean),
      },
      status: status && { [Op.in]: status?.split(",") },
    }).filter(([_, value]) => value)
  );

  return new Promise((resolve, reject) => {
    AttendanceRecords.findAndCountAll({
      where: filterQuery,
      limit: Number(limit) || null,
      offset: Number(offset) || 0,
      order: [[sortBy || "Date", sortOrder || "DESC"]],
      include: {
        model: Employees,
        attributes: ["firstName", "lastName"],
      },
    })
      .then(resolve)
      .catch(reject);
  });
};

export const getRecordByIdService = (recordId) => {
  return new Promise((resolve, reject) => {
    AttendanceRecords.findByPk(recordId)
      .then(async (data: any) => {
        if (!data) {
          return notFoundError(reject, "Record not found");
        }
        resolve(data);
      })
      .catch(reject);
  });
};

export const createNewRecordService = (newRecord) => {
  return new Promise((resolve, reject) => {
    AttendanceRecords.findOne({
      where: {
        date: newRecord.date,
        employeeId: newRecord.employeeId,
      },
    })
      .then(async (data: any) => {
        if (data) {
          return reject({ message: "Record already inserted" });
        }
        if (newRecord?.status == "Absent") {
          const leaveId: any = await createLeaveService({
            dateTo: newRecord?.date,
            dateFrom: newRecord?.date,
            reason: newRecord?.reason,
            leaveTypeId: newRecord?.leaveType,
            employeeId: newRecord?.employeeId,
            status: "Approved",
          });
          newRecord.leaveId = leaveId?.id;
          newRecord.lossOfPayDays = leaveId?.remainingOfLeaveDays <= 0 ? 1 : 0;
        }
        return AttendanceRecords.create(newRecord).then(resolve).catch(reject);
      })
      .catch(reject);
  });
};

export const updateRecordService = (recordId, updateData) => {
  return new Promise((resolve, reject) => {
    AttendanceRecords.findByPk(recordId)
      .then(async (data: any) => {
        if (!data) {
          return notFoundError(reject, "Record not found");
        }

        if (data.status == "Absent" && updateData.status == "Present") {
          updateData.lossOfPayDays = null;
          updateData.leaveId = null;
          updateData.type = "Regular";
          const allLeaveRecords = (await AttendanceRecords.findAll({
            where: {
              leaveId: data.leaveId,
              id: { [Op.ne]: data.id },
            },
          })) as any;

          for (const record of allLeaveRecords) {
            const lop = Math.abs(record.lossOfPayDays) - 1;
            record.lossOfPayDays = lop == 0 ? null : lop;
            await record.save();
          }

          await Leaves.findByPk(data?.leaveId).then((leave: any) => {
            leave.remainingOfLeaveDays = leave?.remainingOfLeaveDays + 1;
            leave.save();
          });
        }

        if (data.status == "Present" && updateData.status == "Absent") {
          const leaveId: any = await createLeaveService({
            dateTo: updateData?.date,
            dateFrom: updateData?.date,
            reason: updateData?.reason,
            leaveTypeId: updateData?.leaveType,
            employeeId: updateData.employeeId,
            status: "Approved",
          });
          updateData.leaveId = leaveId?.id;
          updateData.lossOfPayDays = leaveId?.remainingOfLeaveDays <= 0 ? 1 : 0;
        }

        await data.update(updateData);
        resolve({ message: "Record updated successfully" });
      })
      .catch(reject);
  });
};

export const deleteRecordService = (recordId) => {
  return new Promise((resolve, reject) => {
    AttendanceRecords.findByPk(recordId)
      .then((data) => {
        if (!data) {
          return notFoundError(reject, "Record not found");
        }
        data.destroy();
        resolve({ message: "Record deleted successfully" });
      })
      .catch(reject);
  });
};
