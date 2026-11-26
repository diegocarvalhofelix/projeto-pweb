import { Router } from "express";

import { PermissionController } from "../controller/PermissionController";
import { authMiddleware } from "../middlewares/auth.middleware";
import { permissionMiddleware } from "../middlewares/permission.middleware";

const router = Router();

const controller = new PermissionController();

router.use(authMiddleware);
router.post(
  "/permissions",
  permissionMiddleware("MANAGE_PERMISSIONS"),
  controller.create,
);

router.get(
  "/permissions",
  permissionMiddleware("VIEW_PERMISSIONS"),
  controller.list,
);

export { router as permissionRouter };