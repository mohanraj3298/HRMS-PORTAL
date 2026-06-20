export const fieldSchema = [
  {
    name: "comments",
    label: "Comments",
    fieldtype: "TextField",
    required: true,
    fullWidth: true,
    grid: 12,
  },
];

export interface FormValues {
  comments: string;
}

export const defaultValues: FormValues = {
  comments: "",
};
