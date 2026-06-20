import { Router } from "express";
import {
    createHoliday,
    deleteHoliday,
    getAllHolidays,
    getHolidayById,
    updateHoliday,
} from "./controller";
import { holidayUpdateValidator } from "../../common/utils/validators";

const router = Router();

router.get("/", getAllHolidays);

router.get("/:holidayId", getHolidayById);

router.post("/", createHoliday);

router.put("/:holidayId", holidayUpdateValidator, updateHoliday);

router.delete("/:holidayId", deleteHoliday);

export default router;
