export const fieldSchema = [
  {
    name: "leaveType",
    label: "Leave Type",
    fieldtype: "SelectField",
    required: true,
    grid: 12,
  },
  {
    name: "leaveDaysCount",
    label: "Days Count",
    fieldtype: "TextField",
    required: true,
    grid: 12,
  },
];

export type FormValues = {
  leaveType: string;
  leaveDaysCount: string;
};

export const formDefaultValues = (row?: any) => {
  return {
    leaveType: row?.leaveType || "",
    leaveDaysCount: String(row?.leaveDaysCount || ""),
  };
};
