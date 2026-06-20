import { Router } from "express";
import {
    createTask,
    deleteTask,
    getAllTasks,
    getTaskByEmployeeId,
    getTaskById,
    updateTask,
} from "./controller";

const router = Router();

router.get("/", getAllTasks);

router.get("/:taskId", getTaskById);

router.get("/employee/:employeeId", getTaskByEmployeeId);

router.post("/", createTask);

router.put("/:taskId", updateTask);

router.delete("/:taskId", deleteTask);

export default router;
