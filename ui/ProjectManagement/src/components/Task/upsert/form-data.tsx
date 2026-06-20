import dayjs from "dayjs";
import { taskPriorityOptions, taskStatusOptions } from "../../constants";

export const fieldSchema = [
  {
    name: "projectId",
    label: "Project Id",
    fieldtype: "SelectField",
    required: true,
    grid: 12,
  },
  {
    name: "sprintId",
    label: "Sprint Id",
    fieldtype: "SelectField",
    required: false,
    grid: 12,
  },
  {
    name: "name",
    label: "Name",
    fieldtype: "TextField",
    required: true,
    fullWidth: true,
    grid: 12,
  },
  {
    name: "description",
    label: "Description",
    fieldtype: "TextArea",
    required: true,
    grid: 12,
  },
  {
    name: "startDate",
    label: "Start Date",
    fieldtype: "DatePicker",
    format: "DD/MM/YYYY",
    disablePast: true,
    required: true,
    grid: 12,
  },
  {
    name: "endDate",
    label: "End Date",
    fieldtype: "DatePicker",
    disablePast: true,
    format: "DD/MM/YYYY",
    required: true,
    grid: 12,
  },
  {
    name: "priority",
    label: "Priority",
    fieldtype: "SelectField",
    required: true,
    options: taskPriorityOptions,
    grid: 12,
  },
  {
    name: "status",
    label: "Status",
    fieldtype: "SelectField",
    required: true,
    options: taskStatusOptions,
    grid: 12,
  },
  {
    name: "notes",
    label: "Notes",
    fieldtype: "TextArea",
    required: false,
    grid: 12,
  },
];

export type FormValues =
  | {
      projectId?: string;
      sprintId?: string;
      name: string;
      description: string;
      startDate: Date;
      endDate: Date;
      priority: string;
      status?: string;
    }
  | {
      status: string;
      notes?: string;
    };

export const formDefaultValues = (row, role, isUpdate, Role) => {
  let defaultValues = {
    name: row?.name || "",
    sprintId: row?.sprintId ? row?.sprintId : null,
    description: row?.description || "",
    startDate: row?.startDate ? dayjs(row?.startDate).toDate() : null,
    endDate: row?.endDate ? dayjs(row?.endDate).toDate() : null,
    priority: row?.priority || "",
    ...(isUpdate
      ? { status: row?.status || "" }
      : { projectId: row?.projectId || "" }),
  };

  return role !== Role.Employee
    ? defaultValues
    : {
        status: row?.status || "",
        notes: row?.notes || "",
      };
};
