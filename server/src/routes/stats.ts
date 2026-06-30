import { Router } from "express";
import * as statsController from "../controllers/statsController";
import { authMiddleware } from "../middleware/auth";

const router = Router();

router.use(authMiddleware);
router.get("/summary", statsController.summary);

export default router;
