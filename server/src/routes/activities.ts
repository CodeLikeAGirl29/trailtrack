import { Router } from "express";
import * as activitiesController from "../controllers/activitiesController";
import { authMiddleware } from "../middleware/auth";

const router = Router();

router.use(authMiddleware);
router.get("/", activitiesController.list);
router.get("/:id", activitiesController.getOne);
router.post("/", activitiesController.create);
router.patch("/:id", activitiesController.update);
router.delete("/:id", activitiesController.remove);

export default router;
