export const fieldSchema = [
  {
    name: "employeeId",
    label: "EmployeeId",
    fieldtype: "TextField",
    required: true,
    fullWidth: true,
    grid: 12,
  },
  {
    name: "date",
    label: "Date",
    fieldtype: "DatePicker",
    disablePast: true,
    required: true,
    fullWidth: true,
    grid: 12,
  },
  {
    name: "type",
    label: "Type",
    fieldtype: "SelectField",
    required: false,
    fullWidth: true,
    grid: 12,
    subFieldQueryKey: "type",
  },
  {
    name: "status",
    label: "Status",
    fieldtype: "SelectField",
    required: false,
    fullWidth: true,
    grid: 12,
    subFieldQueryKey: "status",
  },
];

export const leaveTypeSchema = [
  {
    name: "leaveType",
    label: "Leave Type",
    fieldtype: "SelectField",
    required: true,
    grid: 12,
  },
  {
    name: "reason",
    label: "Reason",
    fieldtype: "TextField",
    required: true,
    grid: 12,
  },
];

export type FormValues = {
  employeeId: string;
  date: string;
  type: string;
  status: string;
};

export const getDefaultValues = (attendanceData: any) =>
  ({
    employeeId: attendanceData?.employeeId || "",
    date: attendanceData?.date || "",
    type: attendanceData?.type || "",
    status: attendanceData?.status || "",
  } as FormValues);
