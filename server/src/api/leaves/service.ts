import { Op } from "sequelize";
import { notFoundError } from "../../common/response";
import {
  calculateLeaveBalance,
  calculateLossOfPayDays,
  getLeaveDaysAndRecords,
} from "../../common/utils/helpers";
import AttendanceRecords from "../../models/attendance-records";
import Employees from "../../models/employees";
import Leaves from "../../models/leaves";
import LeaveTypes from "../../models/leavetypes";

export const getAllLeavesWithSearchService = (query) => {
  const { employeeId, dateFrom, dateTo, leaveType, status, offset, limit } =
    query;

  const filter = Object.fromEntries(
    Object.entries({
      employeeId: employeeId && { [Op.in]: employeeId?.split(",").map(Number) },
      dateFrom: dateFrom && dateTo && { [Op.between]: [dateTo, dateFrom] },
      leaveTypeId: leaveType && { [Op.in]: leaveType?.split(",").map(Number) },
      status: status && { [Op.in]: status?.split(",") },
    }).filter(([_, value]) => value)
  );

  return new Promise((resolve, reject) => {
    Leaves.findAndCountAll({
      where: filter,
      offset: Number(offset) || 0,
      limit: Number(limit) || null,
      include: {
        model: Employees,
        attributes: ["firstName", "lastName"],
      },
    })
      .then(resolve)
      .catch(reject);
  });
};

export const getLeaveByIdService = (leaveId) => {
  return new Promise((resolve, reject) => {
    Leaves.findByPk(leaveId)
      .then((data) => {
        if (!data) {
          return notFoundError(reject, "Leave not found");
        }
        resolve(data);
      })
      .catch(reject);
  });
};

export const createLeaveService = (data) => {
  return new Promise((resolve, reject) => {
    LeaveTypes.findByPk(data.leaveTypeId)
      .then(async ({ leaveDaysCount }: any) => {
        const { leaveBalances, totalLeaveDays } = await getLeaveDaysAndRecords(
          data
        );
        const remainingLeaveBalance = leaveBalances ?? leaveDaysCount;
        data.totalLeaveDays = totalLeaveDays;
        data.remainingOfLeaveDays = calculateLeaveBalance(
          data.status,
          remainingLeaveBalance,
          totalLeaveDays
        );
        Leaves.create(data).then(resolve).catch(reject);
      })
      .catch(reject);
  });
};

export const updateLeaveService = (leaveId, updateData) => {
  return new Promise((resolve, reject) => {
    updateData.updatedAt = new Date().toISOString();
    Leaves.findOne({
      where: {
        id: leaveId,
        status: ["Pending"],
      },
    })
      .then(async (data: any) => {
        if (!data) {
          return notFoundError(reject, "Leave not found");
        }
        data.dateTo = updateData.dateTo ?? data.dateTo;
        data.dateFrom = updateData.dateFrom ?? data.dateFrom;

        const { totalLeaveDays, leaveRecords, leaveBalances } =
          await getLeaveDaysAndRecords(data);

        updateData.totalLeaveDays = totalLeaveDays;

        const remainingLeaveBalance =
          leaveBalances ?? data.remainingOfLeaveDays;

        updateData.remainingOfLeaveDays = calculateLeaveBalance(
          updateData.status,
          remainingLeaveBalance,
          totalLeaveDays
        );
        data.update(updateData);

        if (updateData.status == "Approved") {
          const lossOfPayDays = calculateLossOfPayDays(
            remainingLeaveBalance,
            updateData?.remainingOfLeaveDays,
            leaveBalances,
            totalLeaveDays
          );

          await AttendanceRecords.bulkCreate(
            leaveRecords.map((x) => ({
              ...x,
              lossOfPayDays: Math.abs(lossOfPayDays),
            }))
          );
        }
        resolve({ message: "Leave updated successfully" });
      })
      .catch(reject);
  });
};

export const deleteLeaveService = (leaveId) => {
  return new Promise((resolve, reject) => {
    Leaves.findByPk(leaveId)
      .then((data) => {
        if (!data) {
          return notFoundError(reject, "leave not found");
        }
        data.destroy();
        resolve({ message: "Leave deleted successfully" });
      })
      .catch(reject);
  });
};

export const getLeavesByEmployeeIdService = (employeeId) => {
  return new Promise((resolve, reject) => {
    Leaves.findAll({ where: { employeeId } }).then(resolve).catch(reject);
  });
};
