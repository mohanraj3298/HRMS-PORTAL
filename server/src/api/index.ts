import { Router } from "express";
import AttendanceRecords from "./attendance-records/index";
import Documents from "./documents/index";
import Employees from "./employees/index";
import Holidays from "./holidays/index";
import Leaves from "./leaves/index";
import LeaveTypes from "./leavetypes/index";
import MetaDataCollections from "./metadata-collections/index";
import Projects from "./projects/index";
import Sprints from "./sprints/index";
import Tasks from "./tasks/index";
import TimeSheets from "./timesheets/index";

const router = Router();

router.use("/metadatacollections", MetaDataCollections);

router.use("/employees", Employees);

router.use("/projects", Projects);

router.use("/project/tasks", Tasks);

router.use("/leave", LeaveTypes);

router.use("/employee", Leaves);

router.use("/holidays", Holidays);

router.use("/attendance", AttendanceRecords);

router.use("/document", Documents);

router.use("/sprints", Sprints);

router.use("/timesheets", TimeSheets);

export default router;
