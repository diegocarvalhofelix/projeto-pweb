import { Router } from "express";
import { TaskController } from "../controller/TaskController.js";
import { authMiddleware } from "../middlewares/auth.middleware";
import { TaskCoverController } from "../controller/TaskCoverController";
import { upload } from "../middlewares/upload.middleware";

const router = Router();
const controller = new TaskController();
const taskCoverController = new TaskCoverController();

router.use(authMiddleware);

router.post("/task", controller.create);
router.get("/task", controller.list);
router.get("/task/:id", controller.findById);
router.put("/task/:id", controller.update);
router.delete("/task/:id", controller.delete);

router.post(
  "/tasks/:taskId/cover",
  authMiddleware,
  upload.single("cover"),
  taskCoverController.upload,
);

router.get("/tasks/:taskId/cover", authMiddleware, taskCoverController.show);

export { router as tasksRouter };