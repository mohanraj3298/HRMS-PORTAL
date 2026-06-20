import AccessTimeFilledIcon from "@mui/icons-material/AccessTimeFilled";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import ClearIcon from "@mui/icons-material/Clear";
import { convertDateFormat, isLeapYear } from "../common/helpers";
import { LeaveTypes } from "../pages/LeaveType/enums";

export const leaveStatusIcons = {
  Pending: AccessTimeFilledIcon,
  Approved: CheckCircleIcon,
  Rejected: ClearIcon,
};

export const leaveStatus = [
  { key: "Pending", value: "Pending" },
  { key: "Approved", value: "Approved" },
  { key: "Rejected", value: "Rejected" },
];

export const dateFilterOptions = {
  "Last 7 days": -7,
  "Last 30 days": -30,
  "Last 90 days": -90,
  "Last year": isLeapYear(new Date().getFullYear()) ? -365 : -366,
  "Next 30 days": 30,
};

export const filterDropdownSchema = [
  {
    name: "employeeId",
    label: "Employee",
    multiple: true,
    fieldtype: "AutoCompleteDropdown",
  },
  {
    name: "leaveTypeId",
    label: "Leave Type",
    multiple: true,
    fieldtype: "MultiSelectDropdown",
  },
  {
    name: "status",
    label: "Status",
    multiple: true,
    fieldtype: "MultiSelectDropdown",
  },
  {
    name: "date",
    label: "Date",
    multiple: true,
    isDate: true,
    fieldtype: "MultiSelectDropdown",
  },
];

export const initialFilterState = {
  employeeId: [],
  date: [],
  status: [],
};

export const getFilterDropdowns = (leaveTypes, leaveData) => ({
  status: leaveStatus,
  leaveTypeId: leaveTypes?.map(({ leaveType, id }) => ({
    key: `${LeaveTypes[leaveType]} - ${leaveType}`,
    value: id,
  })),
  employeeId: [
    ...new Set(leaveData?.map((employee) => employee.employeeId)),
  ]?.map((employeeId) => ({
    label: `${
      leaveData.find((employee) => employee.employeeId === employeeId)?.Employee
        ?.firstName
    } ${
      leaveData.find((employee) => employee.employeeId === employeeId)?.Employee
        ?.lastName
    } - ${employeeId}`,
    value: employeeId,
  })),
  date: Object.keys(dateFilterOptions)?.map((key) => ({
    key,
    value: key,
  })),
});

export const getDateFilterRange = (value) => {
  if (value !== "") {
    const dateFrom = new Date();
    const currentDate = new Date(dateFrom);
    const dateTo = new Date(
      currentDate.setDate(currentDate.getDate() + dateFilterOptions?.[value])
    );
    return (
      value == "Next 30 days" ? [dateTo, dateFrom] : [dateFrom, dateTo]
    ).map((date) => convertDateFormat(date, "YYYY-MM-DD"));
  }
  return [];
};
