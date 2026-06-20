import { convertDateFormat, isLeapYear } from "../common/helper";

export const attendanceStatus = [
  { key: "Absent", value: "Absent" },
  { key: "Present", value: "Present" },
];

export const dateFilterOptions = {
  "Last 7 days": -7,
  "Last 30 days": -30,
  "Last 90 days": -90,
  "Last year": isLeapYear(new Date().getFullYear()) ? -365 : -366,
  "Next 30 days": 30,
};

export const initialFilterState = {
  employeeId: [],
  date: [],
  status: [],
};

export const filterDropdownSchema = [
  {
    name: "employeeId",
    label: "Employee Id",
    multiple: true,
    fieldtype: "AutoCompleteDropdown",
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

export const getFilterDropdowns = (attendanceData) => {
  return {
    status: attendanceStatus,
    employeeId: [
      ...new Set(attendanceData?.map((employee) => employee.employeeId)),
    ]?.map((employeeId) => ({
      label: `${
        attendanceData.find((employee) => employee.employeeId === employeeId)
          ?.Employee?.firstName
      } ${
        attendanceData.find((employee) => employee.employeeId === employeeId)
          ?.Employee?.lastName
      } - ${employeeId}`,
      value: employeeId,
    })),
    date: Object.keys(dateFilterOptions)?.map((key) => ({
      key,
      value: key,
    })),
  };
};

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
