export const fieldSchema = [
  {
    name: "isActive",
    label: "Active",
    fieldtype: "ToggleSwitch",
    fullWidth: true,
    required: false,
    grid: 12,
  },
  {
    name: "firstName",
    label: "First Name",
    fieldtype: "TextField",
    required: true,
    fullWidth: true,
    grid: 6,
  },
  {
    name: "lastName",
    label: "Last Name",
    fieldtype: "TextField",
    required: true,
    fullWidth: true,
    grid: 6,
  },
  {
    name: "emailId",
    label: "Email Id",
    fieldtype: "TextField",
    required: true,
    fullWidth: true,
    grid: 6,
  },
  {
    name: "gender",
    label: "Gender",
    fieldtype: "SelectField",
    required: true,
    fullWidth: true,
    grid: 6,
    subFieldQueryKey: "gender",
  },
  {
    name: "dob",
    label: "DOB",
    fieldtype: "DatePicker",
    disableFuture: true,
    required: true,
    fullWidth: true,
    grid: 6,
  },
  {
    name: "contactNumber",
    label: "Contact No",
    fieldtype: "TextField",
    required: true,
    fullWidth: true,
    grid: 6,
  },
  {
    name: "bloodGroup",
    label: "Blood Group",
    fieldtype: "SelectField",
    required: true,
    fullWidth: true,
    grid: 6,
    subFieldQueryKey: "bloodGroup",
  },
  {
    name: "aadhaarNumber",
    label: "Aadhaar No",
    fieldtype: "TextField",
    required: true,
    fullWidth: true,
    grid: 6,
  },
  {
    name: "panNumber",
    label: "PAN No",
    fieldtype: "TextField",
    required: true,
    fullWidth: true,
    grid: 6,
  },
  {
    name: "fatherName",
    label: "Father Name",
    fieldtype: "TextField",
    required: true,
    fullWidth: true,
    grid: 6,
  },
  {
    name: "motherName",
    label: "Mother Name",
    fieldtype: "TextField",
    required: true,
    fullWidth: true,
    grid: 6,
  },
  {
    name: "fatherContactNumber",
    label: "Father Contact No",
    fieldtype: "TextField",
    required: true,
    fullWidth: true,
    grid: 6,
  },
  {
    name: "motherContactNumber",
    label: "Mother Contact No",
    fieldtype: "TextField",
    required: true,
    fullWidth: true,
    grid: 6,
  },
  {
    name: "religion",
    label: "Religion",
    fieldtype: "TextField",
    required: true,
    fullWidth: true,
    grid: 6,
  },
  {
    name: "community",
    label: "Community",
    fieldtype: "TextField",
    required: true,
    fullWidth: true,
    grid: 6,
  },
  {
    name: "motherTongue",
    label: "Mother Tongue",
    fieldtype: "TextField",
    required: true,
    fullWidth: true,
    grid: 6,
  },
  {
    name: "maritalStatus",
    label: "Marital Status",
    fieldtype: "TextField",
    required: true,
    fullWidth: true,
    grid: 6,
  },
  {
    name: "employmentType",
    label: "Employment Type",
    fieldtype: "SelectField",
    required: true,
    fullWidth: true,
    grid: 6,
    subFieldQueryKey: "employmentType",
  },
  {
    name: "dateOfJoining",
    label: "DOJ",
    fieldtype: "DatePicker",
    disableFuture: true,
    required: true,
    fullWidth: true,
    grid: 6,
  },
  {
    name: "designation",
    label: "Designation",
    fieldtype: "TextField",
    required: true,
    fullWidth: true,
    grid: 6,
  },
  {
    name: "department",
    label: "Department",
    fieldtype: "TextField",
    required: true,
    fullWidth: true,
    grid: 6,
  },
  {
    name: "addressLine1",
    label: "Address Line 1",
    fieldtype: "TextField",
    required: true,
    fullWidth: true,
    grid: 6,
  },
  {
    name: "addressLine2",
    label: "Address Line 2",
    fieldtype: "TextField",
    required: true,
    fullWidth: true,
    grid: 6,
  },
  {
    name: "city",
    label: "City",
    fieldtype: "TextField",
    required: true,
    fullWidth: true,
    grid: 6,
  },
  {
    name: "pincode",
    label: "Pincode",
    fieldtype: "TextField",
    required: true,
    fullWidth: true,
    grid: 6,
  },
  {
    name: "bankAccountNumber",
    label: "Account No",
    fieldtype: "TextField",
    required: true,
    fullWidth: true,
    grid: 6,
  },
  {
    name: "bankAccountHolderName",
    label: "Account Holder Name",
    fieldtype: "TextField",
    required: true,
    fullWidth: true,
    grid: 6,
  },
  {
    name: "bankAccountIFSCCode",
    label: "IFSC Code",
    fieldtype: "TextField",
    required: true,
    fullWidth: true,
    grid: 6,
  },
  {
    name: "academicInfo",
    label: "Academic Information",
    fieldtype: "FieldArray",
    required: true,
    fields: [
      {
        name: "courseName",
        label: "Course Name",
        fieldtype: "TextField",
        required: true,
        fullWidth: true,
        grid: 6,
      },
      {
        name: "courseType",
        label: "Course Type",
        fieldtype: "TextField",
        required: true,
        fullWidth: true,
        grid: 6,
      },
      {
        name: "yearOfPassing",
        label: "Year Of Passing",
        fieldtype: "DatePicker",
        format: "YYYY",
        disableFuture: true,
        required: true,
        fullWidth: true,
        grid: 6,
      },
      {
        name: "educationalInstitution",
        label: "Educational Institution",
        fieldtype: "TextField",
        required: true,
        fullWidth: true,
        grid: 6,
      },
      {
        name: "overallPercentage",
        label: "Overall Percentage",
        fieldtype: "TextField",
        required: true,
        fullWidth: true,
        grid: 6,
      },
      {
        name: "documents",
        label: "Documents",
        fieldtype: "DocumentField",
        allowedFileTypes: ".pdf,.png,.jpg,.jpeg,.PNG,.JPG,.JPEG",
        required: true,
        fullWidth: true,
        grid: 6,
      },
    ],
  },
  {
    name: "experiences",
    label: "Experiences",
    fieldtype: "FieldArray",
    required: false,
    fields: [
      {
        name: "companyName",
        label: "Company Name",
        fieldtype: "TextField",
        required: false,
        fullWidth: true,
        grid: 6,
      },
      {
        name: "jobTitle",
        label: "Job Title",
        fieldtype: "TextField",
        required: false,
        fullWidth: true,
        grid: 6,
      },
      {
        name: "employmentType",
        label: "Employment Type",
        fieldtype: "SelectField",
        required: false,
        fullWidth: true,
        grid: 6,
        subFieldQueryKey: "employmentType",
      },
      {
        name: "startDate",
        label: "Start Date",
        fieldtype: "DatePicker",
        required: false,
        fullWidth: true,
        grid: 6,
      },
      {
        name: "endDate",
        label: "End Date",
        fieldtype: "DatePicker",
        required: false,
        fullWidth: true,
        grid: 6,
      },
      {
        name: "documents",
        label: "Documents",
        fieldtype: "DocumentField",
        allowedFileTypes: ".pdf,.png,.jpg,.jpeg,.PNG,.JPG,.JPEG",
        required: false,
        fullWidth: true,
        grid: 6,
      },
    ],
  },
];

export const fieldArrayInitialValues = {
  experiences: {
    companyName: "",
    jobTitle: "",
    employmentType: "",
    startDate: "",
    endDate: "",
    documents: "",
  },
  academicInfo: {
    courseName: "",
    courseType: "",
    yearOfPassing: "",
    educationalInstitution: "",
    overallPercentage: "",
    documents: "",
  },
};

type Experience = {
  companyName: string;
  jobTitle: string;
  employmentType: string;
  startDate: string;
  endDate: string;
  documents: string;
};

type academicInfo = {
  courseName: string;
  courseType: string;
  yearOfPassing: string;
  educationalInstitution: string;
  overallPercentage: string;
  documents: string;
};

export type FormValues = {
  isActive: boolean;
  firstName: string;
  lastName: string;
  emailId: string;
  gender: string;
  dob: string;
  contactNumber: string;
  bloodGroup: string;
  aadhaarNumber: string;
  panNumber: string;
  fatherName: string;
  motherName: string;
  fatherContactNumber: string;
  motherContactNumber: string;
  religion: string;
  community: string;
  motherTongue: string;
  employmentType: string;
  maritalStatus: string;
  addressLine1: string;
  addressLine2: string;
  city: string;
  pincode: string;
  department: string;
  designation: string;
  dateOfJoining: string;
  bankAccountNumber: string;
  bankAccountHolderName: string;
  bankAccountIFSCCode: string;
  experiences: Experience[];
  academicInfo: academicInfo[];
  profilePhoto: string;
};

export const getDefaultValues = (employeeData: any, isUpdate: boolean) => {
  const defaultValues: FormValues = {
    isActive: isUpdate ? employeeData?.isActive : true,
    firstName: employeeData?.firstName || "",
    lastName: employeeData?.lastName || "",
    emailId: employeeData?.emailId || "",
    gender: employeeData?.gender || "",
    dob: employeeData?.dob || "",
    contactNumber: employeeData?.contactNumber || "",
    bloodGroup: employeeData?.bloodGroup || "",
    aadhaarNumber: employeeData?.aadhaarNumber || "",
    panNumber: employeeData?.panNumber || "",
    fatherName: employeeData?.fatherName || "",
    motherName: employeeData?.motherName || "",
    fatherContactNumber: employeeData?.fatherContactNumber || "",
    motherContactNumber: employeeData?.motherContactNumber || "",
    religion: employeeData?.religion || "",
    community: employeeData?.community || "",
    motherTongue: employeeData?.motherTongue || "",
    maritalStatus: employeeData?.maritalStatus || "",
    employmentType: employeeData?.employmentType || "",
    dateOfJoining: employeeData?.dateOfJoining || "",
    designation: employeeData?.designation || "",
    department: employeeData?.department || "",
    addressLine1: employeeData?.addressLine1 || "",
    addressLine2: employeeData?.addressLine2 || "",
    city: employeeData?.city || "",
    pincode: employeeData?.pincode || "",
    bankAccountNumber: employeeData?.bankAccountNumber || "",
    bankAccountHolderName: employeeData?.bankAccountHolderName || "",
    bankAccountIFSCCode: employeeData?.bankAccountIFSCCode || "",
    experiences: employeeData?.experiences || [],
    academicInfo: employeeData?.academicInfo || [],
    profilePhoto: employeeData?.profilePhoto || "",
  };

  return defaultValues;
};
