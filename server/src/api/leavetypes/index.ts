import { Router } from "express";
import {
    createLeaveType,
    deleteLeaveType,
    getAllLeaveTypes,
    getLeaveTypeById,
    updateLeaveType,
} from "./controller";
import { leaveTypeUpdateValidator } from "../../common/utils/validators";

const router = Router();

router.get("/types", getAllLeaveTypes);

router.get("/types/:typeId", getLeaveTypeById);

router.post("/types", createLeaveType);

router.put("/types/:typeId", leaveTypeUpdateValidator, updateLeaveType);

router.delete("/types/:typeId", deleteLeaveType);

export default router;
