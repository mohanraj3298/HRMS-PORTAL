import Sprints from "../../models/sprint";
import Tasks from "../../models/tasks";
import {
  createSprintService,
  deleteSprintService,
  getAllSprintService,
  getSprintByIdService,
  updateSprintService,
} from "./service";

jest.mock("../../models/sprint", () => ({
  findAll: jest.fn(),
  findByPk: jest.fn(),
  findOne: jest.fn(),
  // findAndCountAll: jest.fn(),
  bulkCreate: jest.fn(),
  update: jest.fn(),
  destroy: jest.fn(),
}));

jest.mock("../../models/tasks", () => ({
  findAll: jest.fn(),
}));

const mockAllSprints = [
  {
    sprintId: "PROJ0002SP001",
    startDate: "2024-06-24T00:00:00.000Z",
    endDate: "2024-06-29T00:00:00.000Z",
    projectId: "PROJ0002",
    status: "Started",
    daysCount: 1,
    createdAt: "2024-06-28T10:14:05.366Z",
    updatedAt: "2024-06-28T12:23:00.056Z",
  },
  {
    sprintId: "PROJ0002SP002",
    startDate: "2024-06-29T00:00:00.000Z",
    endDate: "2024-07-05T00:00:00.000Z",
    projectId: "PROJ0002",
    status: "Started",
    daysCount: 7,
    createdAt: "2024-06-28T10:58:26.980Z",
    updatedAt: "2024-06-28T12:23:00.060Z",
  },
];

const mockCreateSprint = [
  {
    startDate: "2024-06-29",
    endDate: "2024-07-05",
    projectId: "PROJ0002",
  },
];

describe("Sprints", () => {
  let findAllSprints: jest.Mock,
    findByPkSprint: jest.Mock,
    findOneSprint: jest.Mock,
    // findAndCountAllSprint: jest.Mock,
    bulkCreateSprint: jest.Mock,
    updateSprint: jest.Mock,
    destroySprint: jest.Mock,
    findAllTasks: jest.Mock,
    mockTaskSave: jest.Mock;

  beforeEach(() => {
    findAllSprints = Sprints.findAll = jest.fn();
    findByPkSprint = Sprints.findByPk = jest.fn();
    findOneSprint = Sprints.findOne = jest.fn();
    // findAndCountAllSprint = Sprints.findAndCountAll = jest.fn();
    bulkCreateSprint = Sprints.bulkCreate = jest.fn();
    updateSprint = Sprints.update = jest.fn();
    destroySprint = Sprints.destroy = jest.fn();
    findAllTasks = Tasks.findAll = jest.fn();
    mockTaskSave = jest.fn();
  });

  it("GET - retrieve all sprints", async () => {
    findAllSprints.mockResolvedValue(mockAllSprints);
    await expect(getAllSprintService()).resolves.toBe(mockAllSprints);
    expect(Sprints.findAll).toHaveBeenCalled();
  });

  it("GET - retrieve sprint by id", async () => {
    findByPkSprint.mockResolvedValue(mockAllSprints[0]);
    await expect(
      getSprintByIdService(mockAllSprints[0].sprintId)
    ).resolves.toBe(mockAllSprints[0]);
    expect(Sprints.findByPk).toHaveBeenCalled();
  });

  it("GET - check error while find the sprint", async () => {
    findByPkSprint.mockResolvedValue(null);
    await expect(
      getSprintByIdService(mockAllSprints[0].sprintId)
    ).rejects.toEqual(
      expect.objectContaining({ message: "Sprint not found", status: 404 })
    );
    expect(Sprints.findByPk).toHaveBeenCalled();
  });

  it("POST - create new sprint", async () => {
    bulkCreateSprint.mockResolvedValue(mockCreateSprint);
    await expect(createSprintService(mockCreateSprint)).resolves.toBe(
      mockCreateSprint
    );
    expect(Sprints.findOne).toHaveBeenCalled();
    expect(Sprints.bulkCreate).toHaveBeenCalled();
  });

  it("Post - check error while creating new sprint column null", async () => {
    const createSprintData = [
      { startDate: "2024-06-29", endDate: "2024-07-05" },
    ];
    const error = "projectId does not allow null";
    bulkCreateSprint.mockRejectedValue(new Error(error));
    await expect(createSprintService(createSprintData)).rejects.toEqual(
      expect.objectContaining({ message: error })
    );
    expect(Sprints.bulkCreate).toHaveBeenCalled();
  });

  it("PUT - update sprint", async () => {
    const mockInstance = { update: jest.fn() };
    const sprint: any = { ...mockCreateSprint, ...mockInstance };
    const updateData = { startDate: "2024-06-29", endDate: "2024-07-05" };
    findByPkSprint.mockResolvedValue(sprint);
    await expect(
      updateSprintService(sprint.sprintId, updateData)
    ).resolves.toEqual(
      expect.objectContaining({ message: "Sprint updated successfully" })
    );
    expect(Sprints.findByPk).toHaveBeenCalled();
    expect(sprint.update).toHaveBeenCalled();
  });

  it("PUT - update sprint with status", async () => {
    const mockInstance = { update: jest.fn() };
    const sprint: any = { ...mockCreateSprint, ...mockInstance };
    const updateData = { startDate: "2024-06-24", endDate: "2024-06-27" };
    findByPkSprint.mockResolvedValue(sprint);
    await expect(
      updateSprintService(sprint.sprintId, updateData)
    ).resolves.toEqual(
      expect.objectContaining({ message: "Sprint updated successfully" })
    );
    expect(Sprints.findByPk).toHaveBeenCalled();
    expect(sprint.update).toHaveBeenCalled();
  });

  it("PUT - check error while updating sprint", async () => {
    const updateData = { startDate: "2024-06-29", endDate: "2024-07-05" };
    findByPkSprint.mockResolvedValue(null);
    await expect(
      updateSprintService(mockAllSprints[0].sprintId, updateData)
    ).rejects.toEqual(
      expect.objectContaining({ message: "Sprint not found", status: 404 })
    );
    expect(Sprints.findByPk).toHaveBeenCalled();
  });

  it("DELETE - destroy sprint", async () => {
    const mockInstance = { destroy: jest.fn() };
    const mockDelete = {
      sprintId: "PROJ0002SP001",
      startDate: "2024-06-24T00:00:00.000Z",
      endDate: "2024-06-29T00:00:00.000Z",
      projectId: "PROJ0002",
      status: "Started",
      daysCount: 1,
      createdAt: "2024-06-28T10:14:05.366Z",
      updatedAt: "2024-06-28T12:23:00.056Z",
    };
    const mockDeleteSprint: any = { ...mockDelete, ...mockInstance };
    const mockTasks = [
      { sprintId: "PROJ0002SP001", save: mockTaskSave },
      { sprintId: "PROJ0002SP001", save: mockTaskSave },
    ];

    findByPkSprint.mockResolvedValue(mockDeleteSprint);
    findAllTasks.mockResolvedValue(mockTasks);

    await expect(
      deleteSprintService(mockDeleteSprint.sprintId)
    ).resolves.toEqual(
      expect.objectContaining({ message: "Sprint deleted successfully" })
    );
    expect(Sprints.findByPk).toHaveBeenCalled();
    expect(Tasks.findAll).toHaveBeenCalled();
    expect(mockDeleteSprint.destroy).toHaveBeenCalled();
  }, 10000);

  it("DELETE - check error while deleting sprint", async () => {
    const sprintId = "PROJ0002SP008";
    findByPkSprint.mockResolvedValue(null);

    await expect(deleteSprintService(sprintId)).rejects.toEqual(
      expect.objectContaining({ message: "Sprint not found", status: 404 })
    );
    expect(Sprints.findByPk).toHaveBeenCalled();
  });
});
