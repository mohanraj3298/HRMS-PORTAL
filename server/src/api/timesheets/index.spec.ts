import TimeSheets from "../../models/timesheets";
import {
  createTimeSheetService,
  deleteTimeSheetService,
  getAllTimeSheetsService,
  getTimeSheetByIdService,
  updateTimeSheetService,
} from "./service";

jest.mock("../../models/timesheets", () => ({
  __esModule: true,
  default: {
    findAll: jest.fn(),
    findByPk: jest.fn(),
    create: jest.fn(),
    destroy: jest.fn(),
  },
}));

const mockAllTimeSheet = [
  {
    timeSheetId: 1,
    sunday: 0,
    monday: 8,
    tuesday: 8,
    wednesday: 8,
    thursday: 8,
    friday: 8,
    saturday: 0,
    status: "Open",
    notes: "completed task001",
    comments: "",
    employeeId: 43,
    taskId: "PROJ0002T001",
    createdAt: "2024-07-12T18:16:46.666Z",
    updatedAt: "2024-07-12T18:16:46.666Z",
  },
  {
    timeSheetId: 2,
    sunday: 0,
    monday: 7.5,
    tuesday: 8,
    wednesday: 8,
    thursday: 8,
    friday: 7.5,
    saturday: 0,
    status: "Open",
    notes: "completed task001",
    comments: "",
    employeeId: 43,
    taskId: "PROJ0003T001",
    createdAt: "2024-07-12T18:35:49.313Z",
    updatedAt: "2024-07-16T14:43:49.306Z",
  },
];

const mockCreateTimeSheet = {
  taskId: "PROJ0002T002",
  employeeId: 43,
  sunday: 0,
  monday: 8,
  tuesday: 8,
  wednesday: 8,
  thursday: 8,
  friday: 8,
  saturday: 0,
  status: "Open",
  notes: "completed task001",
  comments: "no issues",
};
describe("TimeSheets", () => {
  let findAllTimeSheet: jest.Mock,
    findByPkTimeSheet: jest.Mock,
    createTimeSheet: jest.Mock,
    deleteTimeSheet: jest.Mock;

  beforeEach(() => {
    findAllTimeSheet = TimeSheets.findAll = jest.fn();
    findByPkTimeSheet = TimeSheets.findByPk = jest.fn();
    createTimeSheet = TimeSheets.create = jest.fn();
    deleteTimeSheet = TimeSheets.destroy = jest.fn();
  });

  it("GET - retrieve all time sheets", async () => {
    const query = {};
    findAllTimeSheet.mockResolvedValue(mockAllTimeSheet);
    await expect(getAllTimeSheetsService(query)).resolves.toBe(mockAllTimeSheet);
    expect(TimeSheets.findAll).toHaveBeenCalled();
  });

  it("GET - retrieve time sheet by id", async () => {
    findByPkTimeSheet.mockResolvedValue(mockAllTimeSheet[0]);
    await expect(
      getTimeSheetByIdService(mockAllTimeSheet[0].timeSheetId)
    ).resolves.toBe(mockAllTimeSheet[0]);
    expect(TimeSheets.findByPk).toHaveBeenCalled();
  });

  it("GET - check error while find the time sheet", async () => {
    const timeSheetId = 2;
    findByPkTimeSheet.mockResolvedValue(null);
    await expect(getTimeSheetByIdService(timeSheetId)).rejects.toEqual(
      expect.objectContaining({ message: "TimeSheet not found", status: 404 })
    );
    expect(TimeSheets.findByPk).toHaveBeenCalled();
  });

  it("POST - create new time sheet", async () => {
    createTimeSheet.mockResolvedValue(mockCreateTimeSheet);
    await expect(createTimeSheetService(mockCreateTimeSheet)).resolves.toBe(
      mockCreateTimeSheet
    );
    expect(TimeSheets.create).toHaveBeenCalled();
  });

  it("POST - check error while creating column null", async () => {
    const timeSheet = {
      timeSheetId: 1,
      taskId: "PROJ0002T002",
      employeeId: 43,
      status: "Open",
    };
    createTimeSheet.mockRejectedValue({
      message: "timeSheetId does not allow null",
    });
    await expect(createTimeSheetService(timeSheet)).rejects.toEqual(
      expect.objectContaining({ message: "timeSheetId does not allow null" })
    );
    expect(TimeSheets.create).toHaveBeenCalled();
  });

  it("PUT - update time sheet", async () => {
    const mockInstance = { update: jest.fn() };
    const timeSheet: any = { ...mockAllTimeSheet[0], ...mockInstance };
    const updateData = {
      monday: 7.5,
      tuesday: 8,
    };
    findByPkTimeSheet.mockResolvedValue(timeSheet);
    await expect(
      updateTimeSheetService(timeSheet.timeSheetId, updateData)
    ).resolves.toEqual(
      expect.objectContaining({ message: "TimeSheet updated successfully" })
    );
    expect(TimeSheets.findByPk).toHaveBeenCalled();
    expect(timeSheet.update).toHaveBeenCalled();
  });

  it("PUT - check error while updating time sheet", async () => {
    const timeSheetId = mockAllTimeSheet[0].timeSheetId;
    const updateData = {
      monday: 7.5,
      tuesday: 8,
    };
    findByPkTimeSheet.mockResolvedValue(null);
    await expect(
      updateTimeSheetService(timeSheetId, updateData)
    ).rejects.toEqual(
      expect.objectContaining({ message: "TimeSheet not found", status: 404 })
    );
    expect(TimeSheets.findByPk).toHaveBeenCalled();
  });

  it("DELETE - delete time sheet", async () => {
    const mockInstance = { destroy: jest.fn() };
    const timeSheet = { ...mockAllTimeSheet[0], ...mockInstance };
    findByPkTimeSheet.mockResolvedValue(timeSheet);
    await expect(
      deleteTimeSheetService(timeSheet.timeSheetId)
    ).resolves.toEqual(
      expect.objectContaining({ message: "TimeSheet deleted successfully" })
    );
    expect(TimeSheets.findByPk).toHaveBeenCalled();
    expect(timeSheet.destroy).toHaveBeenCalled();
  });

  it("DELETE - check found error while deleting time sheet", async () => {
    const timeSheetId = mockAllTimeSheet[0].timeSheetId;
    findByPkTimeSheet.mockResolvedValue(null);
    await expect(deleteTimeSheetService(timeSheetId)).rejects.toEqual(
      expect.objectContaining({ message: "TimeSheet not found", status: 404 })
    );
    expect(TimeSheets.findByPk).toHaveBeenCalled();
  });
});
