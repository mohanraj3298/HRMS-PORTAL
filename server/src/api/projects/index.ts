import { Router } from "express";
import {
    createProject,
    deleteProject,
    getAllProjects,
    getProjectById,
    updateProject,
} from "./controller";

const router = Router();

router.get("/", getAllProjects);

router.get("/:projectId", getProjectById);

router.post("/", createProject);

router.put("/:projectId", updateProject);

router.delete("/:projectId", deleteProject);

export default router;
