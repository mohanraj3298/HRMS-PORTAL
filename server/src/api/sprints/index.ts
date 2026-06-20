import { Router } from "express";
import {
  createSprint,
  deleteSprint,
  getAllSprint,
  getSprintById,
  updateSprint,
} from "./controller";

const router = Router();

router.get("/", getAllSprint);

router.get("/:sprintId", getSprintById);

router.post("/", createSprint);

router.put("/:sprintId", updateSprint);

router.delete("/:sprintId", deleteSprint);

export default router;
