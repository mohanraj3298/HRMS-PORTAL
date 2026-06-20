import Holidays from "../../models/holidays";
import Leaves from "../../models/leaves";

export const getLeaveDaysAndRecords = async (data) => {
  const LeaveDates = [] as any;

  const holidays = (await Holidays.findAll({}))?.map((x: any) => x.eventDate);
  const remainingOfLeaveDays = (
    await Leaves.findOne({
      order: [["updatedAt", "DESC"]],
      where: {
        leaveTypeId: data?.leaveTypeId,
        employeeId: data?.employeeId,
        status: ["Approved"],
      },
    })
  )?.getDataValue("remainingOfLeaveDays");

  for (
    let date = new Date(data?.dateFrom);
    date <= new Date(data?.dateTo);
    date.setDate(date.getDate() + 1)
  ) {
    if (!holidays.includes(new Date(date)) && ![6, 0].includes(date.getDay())) {
      LeaveDates.push(new Date(date));
    }
  }

  return {
    leaveBalances: remainingOfLeaveDays,
    totalLeaveDays: LeaveDates?.length,
    leaveRecords: LeaveDates?.map((date) => ({
      date: date,
      employeeId: data?.employeeId,
      type: "Leave",
      status: "Absent",
      leaveId: data?.id,
    })),
  };
};

export const whereFilter = (query, columns) => {
  let filterObj = {};
  columns.map((x) => {
    if (query[x]) {
      filterObj[x] = query[x];
    }
  });
  return filterObj;
};

export const calculateLeaveBalance = (
  status,
  remainingLeaveBalance,
  totalLeaveDays
) => {
  return status === "Approved"
    ? remainingLeaveBalance - totalLeaveDays
    : remainingLeaveBalance;
};

export const calculateLossOfPayDays = (
  remainingLeaveBalance,
  remainingOfLeaveDays,
  leaveBalances,
  totalLeaveDays
) => {
  return remainingLeaveBalance > 0 && remainingOfLeaveDays < 0
    ? remainingOfLeaveDays
    : leaveBalances <= 0
    ? totalLeaveDays
    : null;
};

export function calculateDaysCountAndStatus(
  startDate: Date,
  endDate: Date
): { daysCount: number; status: string } {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  startDate.setHours(0, 0, 0, 0);
  endDate.setHours(0, 0, 0, 0);

  let daysCount: number;
  let status: string;

  if (startDate.getTime() > today.getTime()) {
    daysCount = (endDate.getTime() - startDate.getTime()) / (1000 * 3600 * 24);
  } else {
    daysCount = (endDate.getTime() - today.getTime()) / (1000 * 3600 * 24);
    status = endDate <= today ? "Completed" : "Started";
  }

  return { daysCount: Math.round(daysCount), status };
}
