import { Router } from "express";
import {
    createNewRecord,
    deleteRecord,
    getAllRecords,
    getRecordById,
    updateRecord,
} from "./controller";

const router = Router();

router.get("/", getAllRecords);

router.get("/:recordId", getRecordById);

router.post("/", createNewRecord);

router.put("/:recordId", updateRecord);

router.delete("/:recordId", deleteRecord);

export default router;
