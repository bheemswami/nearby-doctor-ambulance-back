import { Router } from "express";
import * as controller from "@src/controllers/CommonController";

const router = Router();

router.get("/nearby-search", controller.searchNearby);
router.get("/dashboard-stats", controller.dashboardStats);
router.get("/seed-records", controller.seedRecords);

export default router;
