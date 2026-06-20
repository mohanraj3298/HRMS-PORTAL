import AcademicQualifications from "../../models/academic-qualifications";
import Employees from "../../models/employees";
import Experiences from "../../models/experiences";
import {
  createEmployeeService,
  deleteEmployeeService,
  getAllEmployeesService,
  getEmployeeByEmailService,
  getEmployeeByIdService,
  updateEmployeeService,
} from "./service";

jest.mock("../../models/employees", () => ({
  findAll: jest.fn(),
  findByPk: jest.fn(),
  create: jest.fn(),
  count: jest.fn(),
  findOne: jest.fn(),
}));

jest.mock("../../models/academic-qualifications", () => ({
  destroy: jest.fn(),
  bulkCreate: jest.fn(),
}));

jest.mock("../../models/experiences", () => ({
  findAll: jest.fn(),
  findByPk: jest.fn(),
  create: jest.fn(),
  destroy: jest.fn(),
  bulkCreate: jest.fn(),
}));

const employeeData = {
  empId: 2,
  isActive: false,
  employmentType: "fullTime",
  firstName: "vijay",
  lastName: "r",
  gender: "male",
  dob: "1998-05-29T00:00:00.000Z",
  age: 26,
  contactNumber: 1234567890,
  emailId: "vijay123@gmail.com",
  bloodGroup: "A+",
  aadhaarNumber: "123456789012",
  panNumber: "SX345ER670",
  fatherName: "vijay",
  motherName: "vinitha",
  fatherContactNumber: 1234567890,
  motherContactNumber: 1234567890,
  religion: "Hindu",
  community: "MBC",
  motherTongue: "Tamil",
  maritalStatus: "single",
  addressLine1: "123, south street",
  addressLine2: "kezhpennathur(TK), tiruvannamalai(DT)",
  city: "Tiruvannamalai",
  pincode: 606902,
  profilePhoto: null,
  department: "IT",
  designation: "Software Engineer",
  dateOfJoining: "2024-02-15T00:00:00.000Z",
  bankAccountNumber: "1234567890123",
  bankAccountHolderName: "vijay ranganathan",
  bankAccountIFSCCode: "IOBA07095",
  experiences: [
    {
      companyName: "quarts",
      jobTitle: "sofware developer",
      employmentType: "fulltime",
      startDate: "2022-02-02T00:00:00.000Z",
      endDate: "2023-12-10T00:00:00.000Z",
      yearOfExperience: "2.833333333333333month",
    },
  ],
  academicInfo: [
    {
      courseName: "Physics",
      courseType: "Bsc",
      yearOfPassing: "2018-01-01T00:00:00.000Z",
      educationalInstitution: "Govt Arts& Science College",
      overallPercentage: "80",
    },
  ],
  createdAt: "2024-03-07T15:07:04.616Z",
  updatedAt: "2024-03-07T15:07:04.616Z",
};

const updatedEmployeeData = {
  empId: 2,
  firstName: "kavi",
  experiences: [
    {
      companyName: "quarts",
      jobTitle: "software Engineer",
      employmentType: "fulltime",
      startDate: "2022-02-02T00:00:00.000Z",
      endDate: "2023-12-10T00:00:00.000Z",
      yearOfExperience: "2.833333333333333month",
    },
  ],
  academicInfo: [
    {
      courseName: "Physics",
      courseType: "Bsc(phy)",
      yearOfPassing: "2018-01-01T00:00:00.000Z",
      educationalInstitution: "Govt Arts& Science College",
      overallPercentage: "80",
    },
  ],
};

const mockInstance = {
  update: jest.fn(),
  save: jest.fn(),
  destroy: jest.fn(),
};

describe("Employee Service Functions", () => {
  let findAndCountAllEmployees: jest.Mock,
    findOneEmployee: jest.Mock,
    createEmployee: jest.Mock,
    findByPkEmployee: jest.Mock,
    countEmployee: jest.Mock,
    findOneEmployeeMailId: jest.Mock;
  beforeEach(() => {
    findAndCountAllEmployees = Employees.findAll = jest.fn();
    findOneEmployee = Employees.findOne = jest.fn();
    createEmployee = Employees.create = jest.fn();
    findByPkEmployee = Employees.findByPk = jest.fn();
    countEmployee = Employees.count = jest.fn();
    findOneEmployeeMailId = Employees.findOne = jest.fn();
  });

  it("GET-Should get all employees", async () => {
    countEmployee.mockResolvedValue(10);
    findAndCountAllEmployees.mockResolvedValue(employeeData);
    await expect(getAllEmployeesService({})).resolves.toEqual({
      rows: employeeData,
      count: 10,
    });
    expect(Employees.findAll).toHaveBeenCalled();
  });

  it("GET-Should get all Employees Error Handling", async () => {
    const errorMessage = "Error while fetching Employees Details";
    countEmployee.mockResolvedValue(0);
    findAndCountAllEmployees.mockRejectedValue(new Error(errorMessage));
    await expect(getAllEmployeesService({})).rejects.toEqual(
      expect.objectContaining({ message: errorMessage })
    );
    expect(Employees.findAll).toHaveBeenCalled();
  });

  it("GET-Should get employee by Id", async () => {
    findByPkEmployee.mockResolvedValue(employeeData);
    await expect(getEmployeeByIdService(employeeData.empId)).resolves.toEqual(
      expect.objectContaining(employeeData)
    );
    expect(Employees.findByPk).toHaveBeenCalled();
  });

  it("GET-Should propagate database errors", async () => {
    const errorMessage = "EmployeeId not found";
    findByPkEmployee.mockResolvedValue(null);
    await expect(getEmployeeByIdService(errorMessage)).rejects.toEqual(
      expect.objectContaining({ message: errorMessage })
    );
    expect(Employees.findByPk).toHaveBeenCalled();
  });

  it("POST-Should create a new employee successfully", async () => {
    createEmployee.mockResolvedValue(employeeData);
    await expect(createEmployeeService(employeeData)).resolves.toEqual(
      expect.objectContaining(employeeData)
    );
    expect(Employees.create).toHaveBeenCalled();
  });

  it("POST-Should propagate database errors", async () => {
    const errorEmployeeData = {
      empId: 1,
      isActive: false,
      employmentType: "fullTime",
      firstName: "vijay",
      lastName: "r",
      gender: "male",
      dob: "1998-05-29T00:00:00.000Z",
      age: 26,
      contactNumber: 1234567890,
      emailId: "vijay123@gmail.com",
      bloodGroup: "A+",
      aadhaarNumber: "123456789012",
      panNumber: "SX345ER670",
      fatherName: "vijay",
      motherName: "vinitha",
      fatherContactNumber: 1234567890,
      motherContactNumber: 1234567890,
      religion: "Hindu",
      community: "MBC",
      motherTongue: "Tamil",
      maritalStatus: "single",
      addressLine1: "123, south street",
      addressLine2: "kezhpennathur(TK), tiruvannamalai(DT)",
      city: "Tiruvannamalai",
      pincode: 606902,
      profilePhoto: null,
      department: null,
      designation: "Software Engineer",
      dateOfJoining: "2024-02-15T00:00:00.000Z",
      bankAccountNumber: "1234567890123",
      bankAccountHolderName: "vijay ranganathan",
      bankAccountIFSCCode: "IOBA07095",
      experiences: [
        {
          companyName: "quarts",
          jobTitle: "sofware developer",
          employmentType: "fulltime",
          startDate: "2022-02-02T00:00:00.000Z",
          endDate: "2023-12-10T00:00:00.000Z",
          yearOfExperience: "2.833333333333333month",
        },
      ],
      academicInfo: [
        {
          courseName: "Physics",
          courseType: "Bsc",
          yearOfPassing: "2018-01-01T00:00:00.000Z",
          educationalInstitution: "Govt Arts& Science College",
          overallPercentage: "80",
        },
      ],
      createdAt: "2024-03-07T15:07:04.616Z",
      updatedAt: "2024-03-07T15:07:04.616Z",
    };
    const errorMessage = "Error while create employee";
    createEmployee.mockRejectedValue(new Error(errorMessage));
    await expect(createEmployeeService(errorEmployeeData)).rejects.toEqual(
      expect.objectContaining({ message: errorMessage })
    );
    expect(Employees.create).toHaveBeenCalled();
  });

  it("PUT-Should update employee successfully", async () => {
    const successMessage = "Employee updated successfully";
    const mockEmpData = {
      ...employeeData,
      ...mockInstance,
    };
    findByPkEmployee?.mockResolvedValue(mockEmpData);
    Experiences.destroy = jest.fn();
    Experiences.bulkCreate = jest.fn();
    AcademicQualifications.destroy = jest.fn();
    AcademicQualifications.bulkCreate = jest.fn();
    await expect(
      updateEmployeeService(mockEmpData.empId, updatedEmployeeData)
    ).resolves.toEqual(expect.objectContaining({ message: successMessage }));
    expect(Employees.findByPk).toHaveBeenCalled();
    expect(Experiences.destroy).toHaveBeenCalled();
    expect(Experiences.bulkCreate).toHaveBeenCalled();
    expect(AcademicQualifications.destroy).toHaveBeenCalled();
    expect(AcademicQualifications.bulkCreate).toHaveBeenCalled();
    expect(mockEmpData.update).toHaveBeenCalled();
  });

  it("PUT-should return id not found error", async () => {
    const errorMessage = "EmployeeId not found";
    findByPkEmployee.mockResolvedValue(null);
    await expect(
      updateEmployeeService(updatedEmployeeData.empId, updatedEmployeeData)
    ).rejects.toEqual(expect.objectContaining({ message: errorMessage }));
    expect(Employees.findByPk).toHaveBeenCalled();
  });

  it("DELETE-Should delete employee successfully", async () => {
    const mockDeleteEmployee = { ...employeeData, ...mockInstance };
    findByPkEmployee.mockResolvedValue(mockDeleteEmployee);
    await expect(
      deleteEmployeeService(mockDeleteEmployee.empId)
    ).resolves.toEqual(
      expect.objectContaining({ message: "Employee deleted successfully" })
    );
    expect(Employees.findByPk).toHaveBeenCalled();
    expect(mockDeleteEmployee.destroy).toHaveBeenCalled();
  });

  it("DELETE-Should handle employee id not found", async () => {
    findByPkEmployee.mockResolvedValue(null);
    await expect(deleteEmployeeService(employeeData.empId)).rejects.toEqual(
      expect.objectContaining({ message: "EmployeeId not found" })
    );
    expect(Employees.findByPk).toHaveBeenCalled();
  });

  it("GET - Get employee by employee email id", async () => {
    findOneEmployeeMailId.mockResolvedValue(employeeData);
    await expect(
      getEmployeeByEmailService(employeeData.emailId)
    ).resolves.toEqual(expect.objectContaining(employeeData));
    expect(Employees.findOne).toHaveBeenCalled();
  });

  it("GET - Get employee by employee email id error", async () => {
    const errorMessage = "Employee not found for provided emailId";
    findOneEmployeeMailId.mockResolvedValue(null);
    await expect(getEmployeeByEmailService(errorMessage)).rejects.toEqual(
      expect.objectContaining({ message: errorMessage })
    );
    expect(Employees.findOne).toHaveBeenCalled();
  });
});
