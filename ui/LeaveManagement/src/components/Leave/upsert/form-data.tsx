export const fieldSchema = [
  {
    name: "leaveTypeId",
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
  {
    name: "dateFrom",
    label: "Start Date",
    fieldtype: "DatePicker",
    required: true,
    format: "DD/MM/YYYY",
    disablePast: true,
    grid: 12,
    disableWeekDays: true,
  },
  {
    name: "dateTo",
    label: "End Date",
    fieldtype: "DatePicker",
    required: true,
    disablePast: true,
    format: "DD/MM/YYYY",
    grid: 12,
    disableWeekDays: true,
  },
  {
    name: "status",
    label: "Status",
    fieldtype: "SelectField",
    required: true,
    grid: 12,
  },
  {
    name: "additionalComment",
    label: "Additional Comment",
    fieldtype: "TextField",
    required: false,
    grid: 12,
  },
];

export type FormValues =
  | {
      leaveTypeId: string;
      dateFrom: Date | null;
      dateTo: Date | null;
      reason: string;
    }
  | { status: string; additionalComment: string };

export const formDefaultValues = (row, role, isUpdate, Role) => ({
  leaveTypeId: String(row?.leaveTypeId) || "",
  dateFrom: new Date(row?.dateFrom) || null,
  dateTo: new Date(row?.dateTo) || null,
  reason: row?.reason || "",
  ...(role !== Role.Employee && !isUpdate && { status: row?.status || "" }),
  additionalComment: row?.additionalComment || "",
});
