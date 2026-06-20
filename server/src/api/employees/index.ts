import { Router } from "express";
import {
  createEmployee,
  deleteEmployee,
  getAllEmployees,
  getEmployeeByEmail,
  getEmployeeById,
  updateEmployee,
} from "./controller";

const router = Router();

router.get("/", getAllEmployees);

router.get("/:empId", getEmployeeById);

router.get("/email/:emailId", getEmployeeByEmail);

router.post("/", createEmployee);

router.put("/:empId", updateEmployee);

router.delete("/:empId", deleteEmployee);

export default router;
