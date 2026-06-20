export const setJSONValue = (value) => {
  return JSON.stringify(value);
};

export const getJSONValue = (value) => {
  const jsonText = value;
  return jsonText?.includes("{") ? JSON.parse(value) : null;
};

export const setData = (key, value) => {
  if (key && value instanceof Object) {
    sessionStorage.setItem(key, setJSONValue(value));
  } else {
    sessionStorage.removeItem(key);
  }
};

export const getData = (key) => {
  return getJSONValue(sessionStorage.getItem(key));
};

export const clearData = () => {
  sessionStorage.clear();
};
