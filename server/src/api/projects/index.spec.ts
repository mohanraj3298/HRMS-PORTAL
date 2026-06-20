import Projects from "../../models/projects";
import {
  createProjectService,
  deleteProjectService,
  getAllProjectsService,
  getProjectByIdService,
  updateProjectService,
} from "./service";

jest.mock("../../models/projects", () => ({
  __esModule: true,
  default: {
    findAll: jest.fn(),
    findOne: jest.fn(),
    create: jest.fn(),
  },
}));

const mockAllProjects = [
  {
    projectId: "PROJ0001",
    name: "HrmsPortal",
    description: "for test",
    status: "OnGoing",
    createdAt: "2024-03-05T17:25:28.016Z",
    updatedAt: "2024-03-05T17:25:28.016Z",
    tasks: [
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
        createdAt: "2024-03-05T17:25:28.033Z",
        updatedAt: "2024-03-12T17:39:06.243Z",
      },
    ],
  },
];

const mockCreateProject = {
  projectId: "PROJ0002",
  name: "HrmsPortal",
  description: "hrms management",
  status: "UpComing",
};

describe("Projects", () => {
  let findAllProjects: jest.Mock,
    findOneProject: jest.Mock,
    createProject: jest.Mock,
    findByPkProject: jest.Mock;
  beforeEach(() => {
    findAllProjects = Projects.findAll = jest.fn();
    findOneProject = Projects.findOne = jest.fn();
    createProject = Projects.create = jest.fn();
    findByPkProject = Projects.findByPk = jest.fn();
  });

  it("GET - retrieve all projects", async () => {
    findAllProjects.mockResolvedValue(mockAllProjects);
    await expect(getAllProjectsService()).resolves.toBe(mockAllProjects);
    expect(Projects.findAll).toHaveBeenCalled();
  });

  it("GET - retrieve all projects", async () => {
    findByPkProject.mockResolvedValue(mockAllProjects[0]);
    await expect(
      getProjectByIdService(mockAllProjects[0].projectId)
    ).resolves.toBe(mockAllProjects[0]);
    expect(Projects.findByPk).toHaveBeenCalled();
  });

  it("GET - check not found error while geting project", async () => {
    const projectId = "PROJ0003";
    findByPkProject.mockResolvedValue(null);
    await expect(getProjectByIdService(projectId)).rejects.toEqual(
      expect.objectContaining({ message: "Project not found", status: 404 })
    );
    expect(Projects.findByPk).toHaveBeenCalled();
  });

  it("POST - create new projoct", async () => {
    createProject.mockResolvedValue(mockCreateProject);
    await expect(createProjectService(mockCreateProject)).resolves.toBe(
      mockCreateProject
    );
    expect(Projects.create).toHaveBeenCalled();
  });

  it("POST - check error while creating new projoct column null", async () => {
    const createProjectData = { name: "MentorErp" };
    const error = "description does not allow null";
    createProject.mockRejectedValue(new Error(error));
    await expect(createProjectService(createProjectData)).rejects.toEqual(
      expect.objectContaining({ message: error })
    );
    expect(Projects.create).toHaveBeenCalled();
  });

  it("PUT - update projoct", async () => {
    const mockInstance = { update: jest.fn() };
    const project = { ...mockCreateProject, ...mockInstance };
    const updateData = { name: "HRMS PORTAL" };
    findByPkProject.mockResolvedValue(project);
    await expect(
      updateProjectService(project.projectId, updateData)
    ).resolves.toEqual(
      expect.objectContaining({ message: "Project updated successfully" })
    );
    expect(Projects.findByPk).toHaveBeenCalled();
    expect(project.update).toHaveBeenCalled();
  });

  it("PUT - check not found error while updating project", async () => {
    const projectId = "PROJ0003";
    const updateData = { name: "HRMS PORTAL" };
    findByPkProject.mockResolvedValue(null);
    await expect(updateProjectService(projectId, updateData)).rejects.toEqual(
      expect.objectContaining({ message: "Project not found", status: 404 })
    );
    expect(Projects.findByPk).toHaveBeenCalled();
  });

  it("DELETE - delete project", async () => {
    const mockInstance = { destroy: jest.fn() };
    const project = { ...mockCreateProject, ...mockInstance };
    findByPkProject.mockResolvedValue(project);
    await expect(deleteProjectService(project.projectId)).resolves.toEqual(
      expect.objectContaining({ message: "Project deleted succesfully" })
    );
    expect(Projects.findByPk).toHaveBeenCalled();
    expect(project.destroy).toHaveBeenCalled();
  });

  it("DELETE - check not found error while deleting project", async () => {
    const projectId = "PROJ0003";
    findByPkProject.mockResolvedValue(null);
    await expect(deleteProjectService(projectId)).rejects.toEqual(
      expect.objectContaining({ message: "Project not found", status: 404 })
    );
    expect(Projects.findByPk).toHaveBeenCalled();
  });
});
