import { Router } from "express";
import {
  createLeave,
  deleteLeave,
  getAllLeaves,
  getLeaveById,
  getLeavesByEmployeeId,
  updateLeave,
} from "./controller";

const router = Router();

router.get("/leave", getAllLeaves);

router.get("/leave/:leaveId", getLeaveById);

router.get("/leave/employeeId/:employeeId", getLeavesByEmployeeId);

router.post("/leave", createLeave);

router.put("/leave/:leaveId", updateLeave);

router.delete("/leave/:leaveId", deleteLeave);

export default router;
