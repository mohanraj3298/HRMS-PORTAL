import { Router } from "express";
import { upload } from "../../common/multer";
import { downloadFile, uploadFile } from "./controller";

const router = Router();

router.get("/download/:fileName", downloadFile);

router.post("/upload", upload.single("file"), uploadFile);

export default router;
