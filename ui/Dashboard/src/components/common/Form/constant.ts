export const getError = (formState, name) =>
  name.split(".").reduce((acc, key) => acc?.[key], formState?.errors);

export const getDefaultValues = (formState, name) =>
  name.split(".").reduce((acc, key) => acc?.[key], formState?.defaultValues);
