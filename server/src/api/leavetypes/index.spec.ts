import LeaveTypes from "../../models/leavetypes";
import {
  createLeaveTypeService,
  deleteLeaveTypeService,
  getAllLeaveTypesService,
  getLeaveTypeByIdService,
  updateLeaveTypeService,
} from "./service";

jest.mock("../../models/leavetypes", () => ({
  __esModule: true,
  default: {
    findAll: jest.fn(),
    findOne: jest.fn(),
    create: jest.fn(),
  },
}));

const mockAllLeaveTypes = [
  {
    id: 1,
    leaveType: "SL",
    leaveDaysCount: 12,
  },
  {
    id: 2,
    leaveType: "EL",
    leaveDaysCount: 12,
  },
];

const mockCreateLeaveType = {
  id: 3,
  leaveType: "ML",
  leaveDaysCount: 8,
};

describe("LeaveTypes", () => {
  let findAllLeaveTypes: jest.Mock,
    findOneLeaveType: jest.Mock,
    createLeaveType: jest.Mock,
    findByPkLeaveType: jest.Mock;

  beforeEach(() => {
    findAllLeaveTypes = LeaveTypes.findAll = jest.fn();
    findOneLeaveType = LeaveTypes.findOne = jest.fn();
    createLeaveType = LeaveTypes.create = jest.fn();
    findByPkLeaveType = LeaveTypes.findByPk = jest.fn();
  });

  it("GET - retrieve all leavetypes", async () => {
    findAllLeaveTypes.mockResolvedValue(mockAllLeaveTypes);
    await expect(getAllLeaveTypesService()).resolves.toBe(mockAllLeaveTypes);
    expect(LeaveTypes.findAll).toHaveBeenCalled();
  });

  it("GET - retrieve leavetype by id", async () => {
    findByPkLeaveType.mockResolvedValue(mockAllLeaveTypes[0]);
    await expect(
      getLeaveTypeByIdService(mockAllLeaveTypes[0].id)
    ).resolves.toBe(mockAllLeaveTypes[0]);
    expect(LeaveTypes.findByPk).toHaveBeenCalled();
  });

  it("GET - check error while find the leavetype", async () => {
    const leaveTypeId = 3;
    findByPkLeaveType.mockResolvedValue(null);
    await expect(getLeaveTypeByIdService(leaveTypeId)).rejects.toEqual(
      expect.objectContaining({ message: "Leave type not found", status: 404 })
    );
    expect(LeaveTypes.findByPk).toHaveBeenCalled();
  });

  it("POST - create new leavetype", async () => {
    findOneLeaveType.mockResolvedValue(null);
    createLeaveType.mockResolvedValue(mockCreateLeaveType);
    await expect(createLeaveTypeService(mockCreateLeaveType)).resolves.toBe(
      mockCreateLeaveType
    );
    expect(LeaveTypes.findOne).toHaveBeenCalled();
    expect(LeaveTypes.create).toHaveBeenCalled();
  });

  it("POST - check error while creating column value null", async () => {
    const leaveType = { id: 4, leaveType: "PL" };
    const error = { message: "leaveDaysCount does not allow null" };
    findOneLeaveType.mockResolvedValue(null);
    createLeaveType.mockRejectedValue(error);
    await expect(createLeaveTypeService(leaveType)).rejects.toBe(error);
    expect(LeaveTypes.findOne).toHaveBeenCalled();
    expect(LeaveTypes.create).toHaveBeenCalled();
  });

  it("POST - check error while creating existing leavetype", async () => {
    const existingLeaveType = mockAllLeaveTypes[1];
    findOneLeaveType.mockResolvedValue(existingLeaveType);
    await expect(createLeaveTypeService(existingLeaveType)).rejects.toEqual(
      expect.objectContaining({ message: "Leave type is already exists" })
    );
    expect(LeaveTypes.findOne).toHaveBeenCalled();
  });

  it("PUT - update leavetype", async () => {
    const mockInstance = { update: jest.fn() };
    const leaveType = { ...mockCreateLeaveType, ...mockInstance };
    const updateData = { leaveType: "PL" };
    findOneLeaveType.mockResolvedValue(leaveType);
    await expect(
      updateLeaveTypeService(leaveType.id, updateData)
    ).resolves.toEqual(
      expect.objectContaining({ message: "Leave type updated successfully" })
    );
    expect(LeaveTypes.findOne).toHaveBeenCalled();
    expect(leaveType.update).toHaveBeenCalled();
  });

  it("PUT - check unique contraint error while updating leavetype", async () => {
    const updateData = { leaveType: "EL" };
    const leaveType = { ...mockAllLeaveTypes[1], update: jest.fn() };
    const uniqueConstraintError = { name: "SequelizeUniqueConstraintError" };
    findOneLeaveType.mockResolvedValue(leaveType);
    leaveType.update.mockRejectedValue(uniqueConstraintError);
    await expect(updateLeaveTypeService(2, updateData)).rejects.toEqual(
      expect.objectContaining({
        message: "Leave type must be unique",
      })
    );
    expect(LeaveTypes.findOne).toHaveBeenCalled();
    expect(leaveType.update).toHaveBeenCalled();
  });

  it("PUT - check not found error while updating leavetype", async () => {
    const updateData = { leaveType: "PL" };
    findOneLeaveType.mockResolvedValue(null);
    await expect(updateLeaveTypeService(1, updateData)).rejects.toEqual(
      expect.objectContaining({ message: "Leave type not found", status: 404 })
    );
    expect(LeaveTypes.findOne).toHaveBeenCalled();
  });

  it("DELETE - delete leavetype", async () => {
    const mockInstance = { destroy: jest.fn() };
    const deleteLeaveType = { ...mockCreateLeaveType, ...mockInstance };
    findByPkLeaveType.mockResolvedValue(deleteLeaveType);
    await expect(deleteLeaveTypeService(deleteLeaveType.id)).resolves.toEqual(
      expect.objectContaining({ message: "Leave type deleted successfully" })
    );
    expect(LeaveTypes.findByPk).toHaveBeenCalled();
    expect(deleteLeaveType.destroy).toHaveBeenCalled();
  });

  it("DELETE - check not found error while deleting leavetype", async () => {
    findByPkLeaveType.mockResolvedValue(null);
    await expect(
      deleteLeaveTypeService(mockCreateLeaveType.id)
    ).rejects.toEqual(
      expect.objectContaining({ message: "Leave type not found", status: 404 })
    );
    expect(LeaveTypes.findByPk).toHaveBeenCalled();
  });
});
