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
    name: "collectionItems",
    label: "Collection Items",
    fieldtype: "FieldArray",
    required: true,
    fields: [
      {
        name: "key",
        label: "Key",
        fieldtype: "TextField",
        required: true,
        fullWidth: true,
        grid: 12,
      },
      {
        name: "value",
        label: "Value",
        fieldtype: "TextField",
        required: true,
        fullWidth: true,
        grid: 12,
      },
    ],
  },
];

export const fieldArrayInitialValues = {
  collectionItems: {
    key: "",
    value: "",
  },
};

type collectionItems = {
  key: string;
  value: string;
};

export type FormValues = {
  name: string;
  collectionItems: collectionItems[];
};

export const getDefaultValues = (metaData) => {
  return {
    name: metaData?.name || "",
    collectionItems: metaData?.collectionItems || [],
  } as FormValues;
};
