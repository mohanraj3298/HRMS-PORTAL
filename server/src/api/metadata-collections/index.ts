import { Router } from "express";
import {
  createCollections,
  deleteCollections,
  getCollectionByName,
  getCollections,
  updateCollections,
} from "./controller";

const router = Router();

router.get("/", getCollections);

router.get("/:collectionName", getCollectionByName);

router.post("/", createCollections);

router.put("/:collectionName", updateCollections);

router.delete("/:collectionName", deleteCollections);

export default router;
