export const validationRegex = {
  EMAIL_REGEX: /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/,
  PASSWORD_REGEX:
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&^#])[A-Za-z\d@$!%*?&^#]{8,}$/,
  NAME_REGEX: /^(?!.*\..*\..*)[a-zA-Z. ]*$/,
  AADHAR_REGEX: /^(?:\d{4}[ -]?){2}\d{4}$/,
  MOBILE_NUMBER_REGEX: /^[1-9][0-9]{9}$/,
  SALARY_REGEX: /^[0-9]+$/,
  PIN_CODE_NUMBER_REGEX: /^[1-9][0-9]{5}$/,
  PERCENTAGE_WITHOUT_SYMBOL: /^(100(\.0{1,2})?|\d{1,2}(\.\d{1,2})?)$/,
  ALPHA_NUMERIC_REGEX: /^[a-zA-Z0-9]*$/,
  NUMBER_REGEX: /^\d+$/,
  NUMBER_WITH_SINGLE_DIGIT: /\b([1-9])\b/g,
};

export const VIEW_DATE_FORMAT_WITH_TIME = "dd/MM/yyyy hh:mm:ss a";
export const VIEW_MONTH_DATE_YEAR_FORMAT = "MM-dd-yyyy";
export const VIEW_DATE_MONTH_YEAR_FORMAT = "dd/MM/yyyy";
export const VIEW_DATE_FORMAT = "DD/MM/YYYY";
