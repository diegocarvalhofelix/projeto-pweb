import { AuthController } from "../controller/AuthController";
import { Router, Response, Request } from "express";

const router = Router();

const controller = new AuthController();

router.post("/register", controller.register);

router.post("/login", controller.login);

router.get("/", (req: Request, res: Response) => {
  return res.status(200).json({ message: "API rodando no render..." });
});

export { router as authRoutes };