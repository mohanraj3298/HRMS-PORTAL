import { Router } from "express";
import {
  createTimeSheet,
  deleteTimeSheet,
  getAllTimeSheets,
  getTimeSheetById,
  updateTimeSheet,
} from "./controller";

const router = Router();

router.get("/", getAllTimeSheets);

router.get("/:timeSheetId", getTimeSheetById);

router.post("/", createTimeSheet);

router.put("/:timeSheetId", updateTimeSheet);

router.delete("/:timeSheetId", deleteTimeSheet);

export default router;
