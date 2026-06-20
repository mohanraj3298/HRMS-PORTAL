import { Op } from "sequelize";
import AttendanceRecords from "../../models/attendance-records";
import Employees from "../../models/employees";
import Leaves from "../../models/leaves";
import LeaveTypes from "../../models/leavetypes";
import {
  createLeaveService,
  deleteLeaveService,
  getAllLeavesWithSearchService,
  getLeaveByIdService,
  getLeavesByEmployeeIdService,
  updateLeaveService,
} from "./service";

jest.mock("../../models/leaves", () => ({
  __esModule: true,
  default: {
    findAll: jest.fn(),
    findAndCountAll: jest.fn(),
    findByPk: jest.fn(),
    findOne: jest.fn(),
    create: jest.fn(),
    destroy: jest.fn(),
  },
}));

jest.mock("../../models/leavetypes", () => ({
  __esModule: true,
  default: {
    findAll: jest.fn(),
    findByPk: jest.fn(),
    findOne: jest.fn(),
    create: jest.fn(),
    update: jest.fn(),
    destroy: jest.fn(),
  },
}));

const mockAllLeaves = [
  {
    id: 92,
    dateTo: "2024-05-15",
    dateFrom: "2024-05-16",
    totalLeaveDays: 2,
    reason: "dueto Fever",
    status: "Approved",
    remainingOfLeaveDays: 0,
    additionalComment: null,
    leaveTypeId: 1,
    employeeId: 1,
    createdAt: "2024-03-12T16:03:05.496Z",
    updatedAt: "2024-03-12T16:03:12.813Z",
  },
];

const mockAllLeavesForEmployee = [
  {
    id: 93,
    dateTo: "2024-05-25",
    dateFrom: "2024-05-29",
    totalLeaveDays: 3,
    reason: "dueto Fever",
    status: "Approved",
    remainingOfLeaveDays: -1,
    additionalComment: null,
    leaveTypeId: 1,
    employeeId: 1,
    createdAt: "2024-03-12T16:03:29.550Z",
    updatedAt: "2024-03-12T16:03:44.930Z",
    Employee: {
      firstName: "Mohanraj",
      lastName: "R",
    },
  },
];

const mockCreateLeave = {
  id: 93,
  dateTo: "2024-05-17",
  dateFrom: "2024-05-17",
  totalLeaveDays: 1,
  reason: "vacation",
  remainingOfLeaveDays: -1,
  additionalComment: null,
  leaveTypeId: 1,
  employeeId: 1,
};

const leaveTypes = {
  id: 1,
  leaveType: "SL",
  leaveDaysCount: 2,
};

describe("Leaves", () => {
  let findAllLeaves: jest.Mock,
    findOneLeave: jest.Mock,
    createLeave: jest.Mock,
    findByPkLeave: jest.Mock,
    findByPkLeaveType: jest.Mock,
    findAndCountAllLeave: jest.Mock;

  beforeEach(() => {
    findAllLeaves = Leaves.findAll = jest.fn();
    findOneLeave = Leaves.findOne = jest.fn();
    createLeave = Leaves.create = jest.fn();
    findByPkLeave = Leaves.findByPk = jest.fn();
    findByPkLeaveType = LeaveTypes.findByPk = jest.fn();
    findAndCountAllLeave = Leaves.findAndCountAll = jest.fn();
  });

  it("GET - retrieve all leaves", async () => {
    const query = {};
    const options = {
      where: {},
      limit: null,
      offset: 0,
      include: {
        model: Employees,
        attributes: ["firstName", "lastName"],
      },
    };
    const expected = { rows: mockAllLeaves, count: mockAllLeaves.length };
    findAndCountAllLeave.mockResolvedValue(expected);
    await expect(getAllLeavesWithSearchService(query)).resolves.toStrictEqual(
      expected
    );
    expect(Leaves.findAndCountAll).toHaveBeenCalledWith(options);
  });

  it("GET - retrieve all leaves for employee", async () => {
    const query = { employeeId: "2" };
    const options = {
      where: { employeeId: { [Op.in]: [2] } },
      limit: null,
      offset: 0,
      include: {
        model: Employees,
        attributes: ["firstName", "lastName"],
      },
    };

    findAndCountAllLeave.mockResolvedValue(mockAllLeavesForEmployee);
    await expect(getAllLeavesWithSearchService(query)).resolves.toBe(
      mockAllLeavesForEmployee
    );
    expect(Leaves.findAndCountAll).toHaveBeenCalledWith(options);
  });

  it("GET - retrieve leave by id", async () => {
    const leaveData = mockAllLeaves[0];
    const leaveId = leaveData.id;
    findByPkLeave.mockResolvedValue(leaveData);
    await expect(getLeaveByIdService(leaveId)).resolves.toBe(leaveData);
    expect(Leaves.findByPk).toHaveBeenCalled();
  });

  it("GET - error found during the id check of the leave", async () => {
    const leaveId = 94;
    findByPkLeave.mockResolvedValue(null);
    await expect(getLeaveByIdService(leaveId)).rejects.toEqual(
      expect.objectContaining({ message: "Leave not found", status: 404 })
    );
    expect(Leaves.findByPk).toHaveBeenCalled();
  });

  it("POST - create new leave", async () => {
    findByPkLeaveType.mockResolvedValue(leaveTypes);
    createLeave?.mockResolvedValue(mockCreateLeave);
    await expect(createLeaveService(mockCreateLeave)).resolves.toBe(
      mockCreateLeave
    );
    expect(LeaveTypes.findByPk).toHaveBeenCalled();
    expect(Leaves.create).toHaveBeenCalled();
  });

  it("PUT - should update leave approval status and adjust attendance records for loss of pay", async () => {
    const mockInstance = { update: jest.fn(), getDataValue: jest.fn() };
    const leaveData = {
      ...mockCreateLeave,
      ...mockInstance,
      status: "Pending",
    };
    const updateLeaveData = {
      dateTo: "2024-05-17",
      dateFrom: "2024-05-18",
      status: "Approved",
    };
    findOneLeave?.mockResolvedValue(leaveData);
    AttendanceRecords.bulkCreate = jest.fn();
    await expect(
      updateLeaveService(leaveData.id, updateLeaveData)
    ).resolves.toEqual(
      expect.objectContaining({ message: "Leave updated successfully" })
    );
    expect(Leaves.findOne).toHaveBeenCalled();
    expect(AttendanceRecords.bulkCreate).toHaveBeenCalled();
    expect(leaveData.getDataValue).toHaveBeenCalled();
    expect(leaveData.update).toHaveBeenCalled();
  });

  it("PUT - should update leave rejected status", async () => {
    const mockInstance = { update: jest.fn(), getDataValue: jest.fn() };
    const leaveData = {
      ...mockCreateLeave,
      ...mockInstance,
      status: "Pending",
    };
    const updateLeaveData = {
      dateTo: "2024-05-17",
      dateFrom: "2024-05-18",
      status: "Rejected",
    };
    findOneLeave?.mockResolvedValue(leaveData);
    await expect(
      updateLeaveService(leaveData.id, updateLeaveData)
    ).resolves.toEqual(
      expect.objectContaining({ message: "Leave updated successfully" })
    );
    expect(Leaves.findOne).toHaveBeenCalled();
    expect(leaveData.getDataValue).toHaveBeenCalled();
    expect(leaveData.update).toHaveBeenCalled();
  });

  it("PUT - check error when updating non-existent leave", async () => {
    const leaveId = 94;
    const updateLeaveData = {
      dateTo: "2024-05-16",
      dateFrom: "2024-05-17",
      status: "Approved",
    };
    findOneLeave.mockResolvedValue(null);
    await expect(updateLeaveService(leaveId, updateLeaveData)).rejects.toEqual(
      expect.objectContaining({ message: "Leave not found", status: 404 })
    );
    expect(Leaves.findOne).toHaveBeenCalled();
  });

  it("DELETE - check error when deleting non-existent leave", async () => {
    const deleteLeaveId = 94;
    findByPkLeave.mockResolvedValue(null);
    await expect(deleteLeaveService(deleteLeaveId)).rejects.toEqual(
      expect.objectContaining({ message: "leave not found", status: 404 })
    );
    expect(Leaves.findByPk).toHaveBeenCalled();
  });

  it("DELETE - delete leave by id", async () => {
    const mockInstance = { destroy: jest.fn() };
    const mockDeleteLeave = { ...mockCreateLeave, ...mockInstance };
    findByPkLeave.mockResolvedValue(mockDeleteLeave);
    await expect(deleteLeaveService(mockDeleteLeave.id)).resolves.toEqual(
      expect.objectContaining({ message: "Leave deleted successfully" })
    );
    expect(Leaves.findByPk).toHaveBeenCalled();
    expect(mockDeleteLeave.destroy).toHaveBeenCalled();
  });

  it("GET - get leaves by employee id", async () => {
    const empId = 1;
    findAllLeaves.mockResolvedValue(mockAllLeaves);
    await expect(getLeavesByEmployeeIdService(empId)).resolves.toEqual(
      expect.objectContaining(mockAllLeaves)
    );
    expect(Leaves.findAll).toHaveBeenCalled();
  });
});
