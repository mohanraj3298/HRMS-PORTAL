import AttendanceRecords from "../../models/attendance-records";
import Leaves from "../../models/leaves";
import LeaveTypes from "../../models/leavetypes";
import {
  createNewRecordService,
  deleteRecordService,
  getAllRecordService,
  getRecordByIdService,
  updateRecordService,
} from "./service";

jest.mock("../../models/attendance-records", () => ({
  __esModule: true,
  default: {
    findAndCountAll: jest.fn(),
    findAll: jest.fn(),
    findByPk: jest.fn(),
    findOne: jest.fn(),
    create: jest.fn(),
    update: jest.fn(),
    destroy: jest.fn(),
  },
}));

jest.mock("../leaves/service", () => ({
  createLeaveService: jest.fn(),
}));

jest.mock("../../models/leaves", () => ({
  __esModule: true,
  default: {
    findByPk: jest.fn(),
    create: jest.fn(),
  },
}));

jest.mock("../../models/leavetypes", () => ({
  __esModule: true,
  default: {
    findByPk: jest.fn(),
    findOne: jest.fn(),
  },
}));

const mockAttendanceRecords = [
  {
    id: 29,
    date: "2024-05-14",
    type: "Leave",
    status: "Absent",
    lossOfPayDays: 0,
    employeeId: 2,
    leaveId: 95,
  },
  {
    id: 30,
    date: "2024-05-16",
    type: "Leave",
    status: "Absent",
    lossOfPayDays: 2,
    employeeId: 1,
    leaveId: 2,
  },
];

const mockCreateAttendanceRecord = {
  id: 31,
  date: "2024-05-17",
  type: "Leave",
  status: "Absent",
  lossOfPayDays: 2,
  employeeId: 1,
  leaveId: 2,
};

const mockCreatePresentAttendanceRecord = {
  id: 31,
  date: "2024-05-17",
  type: "Regular",
  status: "Present",
  employeeId: 1,
};

const mockCreateAbsentAttendanceRecord = {
  id: 31,
  date: "2024-05-17",
  type: "Leave",
  status: "Absent",
  employeeId: 1,
  reason: "vacation",
  leaveTypeId: 1,
};

const mockCreatedAttendanceRecord = {
  id: 31,
  date: "2024-05-17",
  type: "Leave",
  status: "Absent",
  lossOfPayDays: 2,
  employeeId: 1,
  dateTo: "2024-05-17",
  dateFrom: "2024-05-17",
  leaveDaysCount: 1,
  reason: "vacation",
  leaveTypeId: 1,
};
const mockCreateLeaveRecord = {
  id: 2,
  employeeId: 1,
  dateTo: "2024-05-17",
  dateFrom: "2024-05-17",
  reason: "unwell",
  leaveTypeId: 1,
  status: "Approved",
  remainingOfLeaveDays: 5,
};

const mockUpdateAttendanceRecords = {
  id: 31,
  date: "2024-05-17",
  type: "Regular",
  status: "Present",
  lossOfPayDays: 2,
  employeeId: 1,
  leaveId: 2,
};

const updateLossOfPayRecords = [
  {
    id: 31,
    date: "2024-05-16",
    type: "Leave",
    status: "Absent",
    lossOfPayDays: 2,
    employeeId: 1,
    leaveId: 2,
    update: jest.fn(),
    save: jest.fn(),
  },
  {
    id: 30,
    date: "2024-05-17",
    type: "Leave",
    status: "Absent",
    lossOfPayDays: 2,
    employeeId: 1,
    leaveId: 2,
    update: jest.fn(),
    save: jest.fn(),
  },
];

const leaveTypes = {
  id: 1,
  leaveType: "SL",
  leaveDaysCount: 1,
};

const mockLeave = {
  id: 2,
  dateTo: "2024-05-17",
  dateFrom: "2024-05-17",
  totalLeaveDays: 1,
  reason: "due to Fever",
  status: "Approved",
  remainingOfLeaveDays: 1,
  additionalComment: null,
  leaveTypeId: 3,
  employeeId: 1,
  createdAt: "2024-05-17T10:21:50.160Z",
  updatedAt: "2024-05-17T10:45:19.663Z",
  lossOfPayDays: 0,
  save: jest.fn(),
};

const mockAllAttendanceRecordForEmployee = [
  {
    id: 142,
    date: "2024-03-22",
    type: "Leave",
    status: "Absent",
    lossOfPayDays: 0,
    employeeId: 6,
    leaveId: 106,
  },
  {
    id: 143,
    date: "2024-03-25",
    type: "Leave",
    status: "Absent",
    lossOfPayDays: 0,
    employeeId: 6,
    leaveId: 106,
  },
];

describe("AttendanceRecords", () => {
  let findAllAttendance: jest.Mock,
    findAndCountAllAttendance: jest.Mock,
    findOneAttendance: jest.Mock,
    createAttendance: jest.Mock,
    findByPkAttendance: jest.Mock,
    findByPkLeaves: jest.Mock,
    findByPkLeaveType: jest.Mock,
    createLeave: jest.Mock,
    findOneLeave: jest.Mock;

  beforeEach(() => {
    findAndCountAllAttendance = AttendanceRecords.findAndCountAll = jest.fn();
    findAllAttendance = AttendanceRecords.findAll = jest.fn();
    findOneAttendance = AttendanceRecords.findOne = jest.fn();
    createAttendance = AttendanceRecords.create = jest.fn();
    findByPkAttendance = AttendanceRecords.findByPk = jest.fn();
    findByPkLeaves = Leaves.findByPk = jest.fn();
    createLeave = Leaves.create = jest.fn();
    findByPkLeaveType = LeaveTypes.findByPk = jest.fn();
    findOneLeave = Leaves.findOne = jest.fn();
  });

  it("GET - retrieve all attendance records", async () => {
    const query = {};
    findAndCountAllAttendance?.mockResolvedValue(mockAttendanceRecords);
    await expect(getAllRecordService(query)).resolves.toBe(
      mockAttendanceRecords
    );
    expect(AttendanceRecords.findAndCountAll).toHaveBeenCalled();
  });

  it("GET - retrieve attendance record by id", async () => {
    const attendanceRecord = mockAttendanceRecords[0];
    const recordId = attendanceRecord.id;
    findByPkAttendance?.mockResolvedValue(mockAttendanceRecords[0]);
    await expect(getRecordByIdService(recordId)).resolves.toEqual(
      attendanceRecord
    );
    expect(AttendanceRecords.findByPk).toHaveBeenCalled();
  });

  it("GET - error found during the id check of the attendance record", async () => {
    const id = mockAttendanceRecords[0].id;
    findByPkAttendance?.mockResolvedValue(null);
    await expect(getRecordByIdService(id)).rejects.toEqual(
      expect.objectContaining({ message: "Record not found", status: 404 })
    );
    expect(AttendanceRecords.findByPk).toHaveBeenCalled();
  });

  it("POST - create new attendance record with status Present", async () => {
    findOneAttendance?.mockResolvedValue(null);
    createAttendance?.mockResolvedValue(mockCreatePresentAttendanceRecord);
    await expect(
      createNewRecordService(mockCreatePresentAttendanceRecord)
    ).resolves.toBe(mockCreatePresentAttendanceRecord);
    expect(AttendanceRecords.findOne).toHaveBeenCalled();
    expect(AttendanceRecords.create).toHaveBeenCalled();
  });

  it("POST - create new attendance record with status Absent", async () => {
    findOneAttendance?.mockResolvedValue(null);
    expect(AttendanceRecords.findOne).not.toHaveBeenCalled();
    findByPkLeaveType.mockResolvedValue(Promise.resolve(leaveTypes));
    createLeave?.mockResolvedValue(Promise.resolve(mockCreateLeaveRecord));
    createAttendance?.mockResolvedValue(
      Promise.resolve(mockCreateAbsentAttendanceRecord)
    );
    expect(mockCreateAbsentAttendanceRecord).toBeDefined();
    await expect(
      createNewRecordService(mockCreateAbsentAttendanceRecord)
    ).resolves.toBe(mockCreateAbsentAttendanceRecord);
    await expect(
      createNewRecordService(mockCreateAbsentAttendanceRecord)
    ).resolves.toEqual(mockCreateAbsentAttendanceRecord);

    expect(AttendanceRecords.findOne).toHaveBeenCalledWith({
      where: {
        date: mockCreateAbsentAttendanceRecord.date,
        employeeId: mockCreateAbsentAttendanceRecord.employeeId,
      },
    });

    expect(AttendanceRecords.create).toHaveBeenCalled();
  });

  it("POST - error when creating existing attendance record", async () => {
    findOneAttendance?.mockResolvedValue(mockCreateAttendanceRecord);
    await expect(
      createNewRecordService(mockCreateAttendanceRecord)
    ).rejects.toEqual(
      expect.objectContaining({ message: "Record already inserted" })
    );
    expect(AttendanceRecords.findOne).toHaveBeenCalled();
  });

  it("PUT - update attendance record", async () => {
    const mockInstance = { update: jest.fn() };
    const attendanceRecord = {
      ...mockCreateAttendanceRecord,
      ...mockInstance,
    };
    const updateData = { date: "2024-05-15" };
    const updateRecordId = attendanceRecord.id;
    findByPkAttendance?.mockResolvedValue(attendanceRecord);
    await expect(
      updateRecordService(updateRecordId, updateData)
    ).resolves.toEqual(
      expect.objectContaining({ message: "Record updated successfully" })
    );
    expect(AttendanceRecords.findByPk).toHaveBeenCalled();
    expect(attendanceRecord.update).toHaveBeenCalled();
  });

  it("PUT - should update lossOfPayDays for related records when status changes from Absent to Present", async () => {
    const mockInstance = { update: jest.fn(), save: jest.fn() };
    const attendanceRecord = {
      ...mockCreateAttendanceRecord,
      ...mockInstance,
    };
    const updateRecordId = attendanceRecord.id;
    findByPkAttendance?.mockResolvedValue(attendanceRecord);
    findAllAttendance?.mockResolvedValue(updateLossOfPayRecords);
    findByPkLeaves.mockResolvedValue(mockLeave);
    await expect(
      updateRecordService(updateRecordId, mockUpdateAttendanceRecords)
    ).resolves.toEqual(
      expect.objectContaining({ message: "Record updated successfully" })
    );
    expect(AttendanceRecords.findByPk).toHaveBeenCalled();
    expect(AttendanceRecords.findAll).toHaveBeenCalled();
    expect(updateLossOfPayRecords[1].save).toHaveBeenCalled();
    expect(findByPkLeaves).toHaveBeenCalled();
    expect(attendanceRecord.update).toHaveBeenCalled();
  });

  it("PUT - Should update lossOfPayDays when status changes from Present to Absent", async () => {
    const recordId = 1;
    const existingRecord = {
      id: recordId,
      status: "Present",
      leaveId: null,
      lossOfPayDays: null,
      update: jest.fn(),
    };

    const updateData = {
      status: "Absent",
      date: new Date(),
      reason: "Sick",
      leaveType: 1,
      employeeId: 1,
    };

    findByPkAttendance.mockResolvedValue(existingRecord);
    createLeave?.mockResolvedValue({ id: 1, remainingOfLeaveDays: 0 });
    findByPkLeaves.mockResolvedValue({
      remainingOfLeaveDays: 1,
      save: jest.fn(),
    });

    const response = await updateRecordService(recordId, updateData);

    expect(existingRecord.update).toHaveBeenCalledWith({
      leaveId: 1,
      lossOfPayDays: 1,
      ...updateData,
    });
    expect(response).toEqual({ message: "Record updated successfully" });
  });

  it("PUT - error when updating non-existent attendance record", async () => {
    const updateRecordId = 32;
    findByPkAttendance?.mockResolvedValue(null);
    await expect(
      updateRecordService(updateRecordId, mockUpdateAttendanceRecords)
    ).rejects.toEqual(
      expect.objectContaining({ message: "Record not found", status: 404 })
    );
    expect(AttendanceRecords.findByPk).toHaveBeenCalled();
  });

  it("DELETE - delete attendance record by id", async () => {
    const mockInstance = { destroy: jest.fn() };
    const attendanceRecord = { ...mockCreateAttendanceRecord, ...mockInstance };
    const deleteRecordId = attendanceRecord.id;
    findByPkAttendance?.mockResolvedValue(attendanceRecord);
    await expect(deleteRecordService(deleteRecordId)).resolves.toEqual(
      expect.objectContaining({ message: "Record deleted successfully" })
    );
    expect(AttendanceRecords.findByPk).toHaveBeenCalled();
    expect(attendanceRecord.destroy).toHaveBeenCalled();
  });

  it("DELETE - error when deleting non-existent attendance record", async () => {
    const deleteRecordId = 31;
    findByPkAttendance?.mockResolvedValue(null);
    await expect(deleteRecordService(deleteRecordId)).rejects.toEqual(
      expect.objectContaining({ message: "Record not found", status: 404 })
    );
    expect(AttendanceRecords.findByPk).toHaveBeenCalled();
  });
});
