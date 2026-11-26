import { AuthService } from "../services/AuthService";
import { Request, Response } from "express";

const authService = new AuthService();

export class AuthController {
  async register(req: Request, res: Response) {
    const user = await authService.register(req.body);

    return res.status(201).json(user);
  }

  async login(req: Request, res: Response) {
    const token = await authService.login(req.body);

    return res.json(token);
  }
}