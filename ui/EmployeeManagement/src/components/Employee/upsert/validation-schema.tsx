import * as yup from "yup";
import { validationRegex } from "../../../../../Dashboard/src/common/constant";
import { FormValues } from "./form-data";

export const ValidationSchema = (t) => {
  return yup.object({
    isActive: yup.boolean(),
    firstName: yup
      .string()
      .required(t("employee_firstName_required"))
      .matches(
        validationRegex.NAME_REGEX,
        t("employee_firstName_invalid_format")
      ),
    lastName: yup
      .string()
      .required(t("employee_lastName_required"))
      .matches(
        validationRegex.NAME_REGEX,
        t("employee_lastName_invalid_format")
      ),
    emailId: yup
      .string()
      .required(t("employee_email_address_required"))
      .matches(
        validationRegex.EMAIL_REGEX,
        t("employee_email_address_invalid_format")
      ),
    gender: yup.string().required(t("employee_gender_required")),
    dob: yup.string().required(t("employee_dob_required")),
    contactNumber: yup
      .string()
      .required(t("employee_contact_number_required"))
      .matches(
        validationRegex.MOBILE_NUMBER_REGEX,
        t("employee_contact_number_invalid_format")
      ),
    bloodGroup: yup.string().required(t("employee_blood_group_required")),
    aadhaarNumber: yup
      .string()
      .required(t("employee_aadhaar_number_required"))
      .matches(
        validationRegex.AADHAR_REGEX,
        t("employee_aadhaar_number_invalid_format")
      ),
    panNumber: yup.string().required(t("employee_pan_number_required")),
    fatherName: yup
      .string()
      .required(t("employee_fatherName_required"))
      .matches(
        validationRegex.NAME_REGEX,
        t("employee_fatherName_invalid_format")
      ),
    motherName: yup
      .string()
      .required(t("employee_motherName_required"))
      .matches(
        validationRegex.NAME_REGEX,
        t("employee_motherName_invalid_format")
      ),
    fatherContactNumber: yup
      .string()
      .required(t("employee_father_contact_number_required"))
      .matches(
        validationRegex.MOBILE_NUMBER_REGEX,
        t("employee_father_contact_number_invalid_format")
      ),
    motherContactNumber: yup
      .string()
      .required(t("employee_mother_contact_number_required"))
      .matches(
        validationRegex.MOBILE_NUMBER_REGEX,
        t("employee_mother_contact_number_invalid_format")
      ),
    religion: yup.string().required(t("employee_religion_required")),
    community: yup.string().required(t("employee_community_required")),
    motherTongue: yup.string().required(t("employee_mother_tongue_required")),
    maritalStatus: yup.string().required(t("employee_marital_status_required")),
    employmentType: yup.string().required(t("employee_employee_type_required")),
    dateOfJoining: yup.string().required(t("employee_dateofjoin_required")),
    designation: yup.string().required(t("employee_designation_required")),
    department: yup.string().required(t("employee_department_required")),
    addressLine1: yup.string().required(t("employee_address_line1_required")),
    addressLine2: yup.string().required(t("employee_address_line2_required")),
    city: yup.string().required(t("employee_city_required")),
    pincode: yup
      .string()
      .required(t("employee_pincode_required"))
      .matches(
        validationRegex.PIN_CODE_NUMBER_REGEX,
        t("employee_pincode__invalid_format")
      ),
    bankAccountNumber: yup
      .string()
      .required(t("employee_bank_account_number_required"))
      .matches(
        validationRegex.ALPHA_NUMERIC_REGEX,
        t("employee_bank_account_number_invalid_format")
      ),
    bankAccountHolderName: yup
      .string()
      .required(t("employee_bank_account_holdername_required"))
      .matches(
        validationRegex.NAME_REGEX,
        t("employee_bank_account_holdername_invalid_format")
      ),
    bankAccountIFSCCode: yup
      .string()
      .required(t("employee_bank_account_ifsc_code_required"))
      .matches(
        validationRegex.ALPHA_NUMERIC_REGEX,
        t("employee_bank_account_ifsc_code__invalid_format")
      ),
    academicInfo: yup
      .array()
      .required()
      .of(
        yup.object({
          courseName: yup
            .string()
            .required(t("employee_academic_infos_course_name_required")),
          courseType: yup
            .string()
            .required(t("employee_academic_infos_coursetype_required")),
          yearOfPassing: yup
            .string()
            .required(t("employee_academic_infos_yearofpassing_required")),
          educationalInstitution: yup
            .string()
            .required(
              t("employee_academic_infos_educational_institution_required")
            ),
          overallPercentage: yup
            .string()
            .required(t("employee_academic_infos_overall_percentage_required")),
          documents: yup
            .string()
            .required(t("employee_academic_infos_documents_required")),
        })
      )
      .test((value) => {
        return value.length > 0;
      }),
    experiences: yup.array().of(
      yup.object({
        companyName: yup.string(),
        jobTitle: yup.string(),
        employmentType: yup.string(),
        startDate: yup.string(),
        endDate: yup.string(),
        documents: yup.string(),
      })
    ),
    profilePhoto: yup.string(),
  }) as yup.ObjectSchema<FormValues>;
};
