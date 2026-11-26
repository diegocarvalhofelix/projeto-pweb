import { Router } from "express";

import { RoleController } from "../controller/RoleController";
import { authMiddleware } from "../middlewares/auth.middleware";
import { permissionMiddleware } from "../middlewares/permission.middleware";

const router = Router();

const controller = new RoleController();

router.use(authMiddleware);
router.post("/roles", permissionMiddleware("MANAGE_ROLES"), controller.create);
router.get("/roles", permissionMiddleware("VIEW_ROLES"), controller.list);
router.post(
  "/roles/:roleId/permissions",
  permissionMiddleware("MANAGE_ROLES"),
  controller.addPermission,
);
router.post(
  "/users/:userId/roles",
  permissionMiddleware("MANAGE_USERS"),
  controller.assignRole,
);
export { router as roleRouter };