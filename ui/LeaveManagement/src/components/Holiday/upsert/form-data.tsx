export const fieldSchema = [
  {
    name: "eventName",
    label: "Event Name",
    fieldtype: "TextField",
    required: true,
    grid: 12,
  },
  {
    name: "eventDate",
    label: "Event Date",
    fieldtype: "DatePicker",
    required: true,
    format: "DD/MM/YYYY",
    grid: 12,
  },
  {
    name: "optional",
    label: "Swapable",
    fieldtype: "CheckBox",
    required: false,
    grid: 12,
  },
];

export type FormValues = {
  eventName: string;
  eventDate: Date | null;
  optional?: boolean;
};

export const formDefaultValues = (row) => ({
  eventName: row?.eventName || "",
  eventDate: new Date(row?.eventDate) || null,
  optional: row?.optional || false,
});
