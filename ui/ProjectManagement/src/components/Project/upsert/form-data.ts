import { projectStatusOptions } from "../../../pages/Project/constants";

export const fieldSchema = [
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
    name: "status",
    label: "Status",
    fieldtype: "SelectField",
    required: false,
    options: projectStatusOptions,
    grid: 12,
  },
];

export interface FormFieldType {
  name: string;
  description: string;
  status?: string;
}

export const formDefaultValues = (row) => ({
  name: row?.name || "",
  description: row?.description || "",
  status: row?.status || "",
});
