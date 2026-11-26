import { RoutesController } from "../controller/RoutesController";
import { Router } from "express";

const router = Router();

const controller = new RoutesController();

router.post("/register", controller.register);

router.put("/edit", controller.edit);

router.delete("/delete", controller.delete);

router.get("/search/:id", controller.searchRoute);


export { router as routesRoutes };