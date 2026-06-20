import Tasks from "../../models/tasks";
import TimeSheets from "../../models/timesheets";
import {
  createTaskService,
  deleteTaskService,
  getAllTasksWithSearchService,
  getTaskByEmployeeIdService,
  getTaskByIdService,
  updateTaskService,
} from "./service";

jest.mock("../../models/tasks", () => ({
  __esModule: true,
  default: {
    findAll: jest.fn(),
    findAndCountAll: jest.fn(),
    findOne: jest.fn(),
    create: jest.fn(),
  },
}));

const mockAllTasks = [
  {
    taskId: "PROJ0001T001",
    name: "show all column",
    description: "some",
    startDate: "2024-02-16T00:00:00.000Z",
    endDate: "2024-02-21T00:00:00.000Z",
    priority: "low",
    status: "Todo",
    assignedBy: "TL",
    completionDate: null,
    notes: null,
    projectId: "PROJ0001",
    employeeId: 1,
    sprintId: null,
    createdAt: "2024-03-05T17:25:28.033Z",
    updatedAt: "2024-03-12T17:39:06.243Z",
  },
  {
    taskId: "PROJ0001T002",
    name: "show sidebar",
    description: "some",
    startDate: "2024-02-16T00:00:00.000Z",
    endDate: "2024-02-21T00:00:00.000Z",
    priority: "low",
    status: "Todo",
    assignedBy: "TL",
    completionDate: null,
    notes: null,
    projectId: "PROJ0001",
    sprintId: null,
    employeeId: 2,
    createdAt: "2024-03-05T17:25:37.270Z",
    updatedAt: "2024-03-12T17:40:16.936Z",
  },
];

const employeeTasks = [
  {
    taskId: "PROJ0001T005",
    name: "show all column",
    description: "some",
    startDate: "2024-02-16T00:00:00.000Z",
    endDate: "2024-02-21T00:00:00.000Z",
    priority: "low",
    status: "InProgress",
    assignedBy: "TL",
    completionDate: null,
    notes: null,
    projectId: "PROJ0001",
    employeeId: 1,
    sprintId: null,
    createdAt: "2024-03-05T17:25:28.033Z",
    updatedAt: "2024-03-12T17:39:06.243Z",
  },
  {
    taskId: "PROJ0001T006",
    name: "show sidebar",
    description: "some",
    startDate: "2024-02-16T00:00:00.000Z",
    endDate: "2024-02-21T00:00:00.000Z",
    priority: "low",
    status: "Todo",
    assignedBy: "TL",
    completionDate: null,
    notes: null,
    projectId: "PROJ0001",
    employeeId: 1,
    sprintId: null,
    createdAt: "2024-03-05T17:25:37.270Z",
    updatedAt: "2024-03-12T17:40:16.936Z",
  },
];

const mockCreateTask = {
  taskId: "PROJ0001T003",
  name: "show sidebar",
  description: "some",
  startDate: "2024-02-16T00:00:00.000Z",
  endDate: "2024-02-21T00:00:00.000Z",
  priority: "low",
  status: "Not Assigned",
  assignedBy: null,
  completionDate: null,
  notes: null,
  projectId: "PROJ0001",
  employeeId: null,
  sprintId: null,
  createdAt: "2024-03-12T17:39:58.766Z",
  updatedAt: "2024-03-12T17:40:57.733Z",
};

const mockCreateTaskWithSprint = {
  taskId: "PROJ0002T007",
  name: "hrms 01 employee",
  description: "Create new model in Employee",
  startDate: "2024-05-28T00:00:00.000Z",
  endDate: "2024-06-01T00:00:00.000Z",
  priority: "Medium",
  status: "Not Assigned",
  assignedBy: null,
  completionDate: null,
  notes: null,
  projectId: "PROJ0002",
  sprintId: "PROJ0002SP001",
  employeeId: null,
  createdAt: "2024-06-28T10:38:06.536Z",
  updatedAt: "2024-06-28T11:00:41.746Z",
};

describe("Tasks", () => {
  let findAllTasks: jest.Mock,
    findOneTask: jest.Mock,
    createTask: jest.Mock,
    findByPkTask: jest.Mock,
    findAndCountAllTasks: jest.Mock,
    findAllTimeSheet: jest.Mock,
    mockTaskSave: jest.Mock;

  beforeEach(() => {
    findAllTasks = Tasks.findAll = jest.fn();
    findOneTask = Tasks.findOne = jest.fn();
    createTask = Tasks.create = jest.fn();
    findByPkTask = Tasks.findByPk = jest.fn();
    findAndCountAllTasks = Tasks.findAndCountAll = jest.fn();
    findAllTimeSheet = TimeSheets.findAll = jest.fn();
    mockTaskSave = jest.fn();
  });

  it("GET - retrieve all tasks", async () => {
    const query = {};
    const options = { where: query, limit: null, offset: 0 };
    const expected = { rows: mockAllTasks, count: mockAllTasks.length };
    findAndCountAllTasks.mockResolvedValue(expected);
    await expect(getAllTasksWithSearchService({})).resolves.toBe(expected);
    expect(Tasks.findAndCountAll).toHaveBeenCalledWith(options);
  });

  it("GET - retrieve task by id", async () => {
    findByPkTask.mockResolvedValue(mockAllTasks[0]);
    await expect(getTaskByIdService(mockAllTasks[0].taskId)).resolves.toBe(
      mockAllTasks[0]
    );
    expect(Tasks.findByPk).toHaveBeenCalled();
  });

  it("GET - check found error while getting task by id", async () => {
    const taskId = "PROJ0001T010";
    findByPkTask.mockResolvedValue(null);
    await expect(getTaskByIdService(taskId)).rejects.toEqual(
      expect.objectContaining({ message: "Task not found", status: 404 })
    );
    expect(Tasks.findByPk).toHaveBeenCalled();
  });

  it("POST - create new task", async () => {
    createTask.mockResolvedValue(mockCreateTask);
    await expect(createTaskService(mockCreateTask)).resolves.toBe(
      mockCreateTask
    );
    expect(Tasks.create).toHaveBeenCalled();
  });

  it("POST - create new task with sprint", async () => {
    createTask.mockResolvedValue(mockCreateTaskWithSprint);
    await expect(createTaskService(mockCreateTaskWithSprint)).resolves.toBe(
      mockCreateTaskWithSprint
    );
    expect(Tasks.create).toHaveBeenCalled();
  });

  it("POST - check error while creating column null", async () => {
    const task = {
      taskId: "PROJ0001T003",
      description: "some",
      startDate: "2024-02-16T00:00:00.000Z",
      endDate: "2024-02-21T00:00:00.000Z",
      priority: "low",
      status: "Not Assigned",
      assignedBy: null,
      completionDate: null,
      notes: null,
      projectId: "PROJ0001",
      employeeId: null,
      createdAt: "2024-03-12T17:39:58.766Z",
      updatedAt: "2024-03-12T17:40:57.733Z",
    };
    createTask.mockRejectedValue(new Error("Name does not allow null"));
    await expect(createTaskService(task)).rejects.toEqual(
      expect.objectContaining({ message: "Name does not allow null" })
    );
    expect(Tasks.create).toHaveBeenCalled();
  });

  it("PUT - should update task and assign to employee when updating", async () => {
    const mockInstance = { update: jest.fn() };
    const task = { ...mockCreateTask, ...mockInstance };
    const updateData = {
      endDate: "2024-02-19T00:00:00.000Z",
      employeeId: 1,
    };
    findByPkTask.mockResolvedValue(task);
    await expect(updateTaskService(task.taskId, updateData)).resolves.toEqual(
      expect.objectContaining({ message: "Task updated successfully" })
    );
    expect(Tasks.findByPk).toHaveBeenCalled();
    expect(task.update).toHaveBeenCalled();
  });

  it("PUT - update task with sprint", async () => {
    const mockInstance = { update: jest.fn() };
    const task = { ...mockCreateTaskWithSprint, ...mockInstance };
    const updateData = {
      endDate: "2024-02-19T00:00:00.000Z",
      sprintId: "PROJ0002SP001",
    };
    findByPkTask.mockResolvedValue(task);
    await expect(updateTaskService(task.taskId, updateData)).resolves.toEqual(
      expect.objectContaining({ message: "Task updated successfully" })
    );
    expect(Tasks.findByPk).toHaveBeenCalled();
    expect(task.update).toHaveBeenCalled();
  });

  it("PUT - should update task status to 'Done' and assign to employee when updating", async () => {
    const mockInstance = { update: jest.fn() };
    const task = { ...mockAllTasks[0], ...mockInstance };
    const updateData = { status: "Done" };
    findByPkTask.mockResolvedValue(task);
    await expect(updateTaskService(task.taskId, updateData)).resolves.toEqual(
      expect.objectContaining({ message: "Task updated successfully" })
    );
    expect(Tasks.findByPk).toHaveBeenCalled();
    expect(task.update).toHaveBeenCalled();
  });

  it("PUT - check found error while updating task", async () => {
    const taskId = mockAllTasks[0].taskId;
    const updateData = { status: "Done" };
    findByPkTask.mockResolvedValue(null);
    await expect(updateTaskService(taskId, updateData)).rejects.toEqual(
      expect.objectContaining({ message: "Task not found", status: 404 })
    );
    expect(Tasks.findByPk).toHaveBeenCalled();
  });

  it("GET - retrieve all tasks for assigned employee", async () => {
    const employeeId = 1;
    findAllTasks.mockResolvedValue(employeeTasks);
    await expect(getTaskByEmployeeIdService(employeeId)).resolves.toBe(
      employeeTasks
    );
    expect(Tasks.findAll).toHaveBeenCalled();
  });

  it("GET - retrieve all tasks for assigned employee when employee is found", async () => {
    const employeeId = 3;
    findAllTasks.mockResolvedValue(null);
    await expect(getTaskByEmployeeIdService(employeeId)).rejects.toEqual(
      expect.objectContaining({
        message: "Employee tasks not found",
        status: 404,
      })
    );
    expect(Tasks.findAll).toHaveBeenCalled();
  });

  it("DELETE - delete task", async () => {
    const mockInstance = { destroy: jest.fn() };
    const mockTimeSheet: any = [
      { timeSheetId: "PROJ0002T001", save: mockTaskSave },
      { timeSheetId: "PROJ0002T002", save: mockTaskSave },
    ];
    const task = { ...mockCreateTask, ...mockInstance };
    findByPkTask.mockResolvedValue(task);
    findAllTimeSheet.mockResolvedValue([
      {
        timeSheetId: mockTimeSheet.timeSheetId,
        save: mockTaskSave,
      },
    ]);
    await expect(deleteTaskService(task.taskId)).resolves.toEqual(
      expect.objectContaining({ message: "Task deleted successfully" })
    );
    expect(Tasks.findByPk).toHaveBeenCalled();
    expect(TimeSheets.findAll).toHaveBeenCalled();
    expect(task.destroy).toHaveBeenCalled();
  });

  it("DELETE - check found error while deleting task", async () => {
    const taskId = "PROJ0002T001";
    findByPkTask.mockResolvedValue(null);
    await expect(deleteTaskService(taskId)).rejects.toEqual(
      expect.objectContaining({ message: "Task not found", status: 404 })
    );
    expect(Tasks.findByPk).toHaveBeenCalled();
  });
});
