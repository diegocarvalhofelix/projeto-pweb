
import { Request, Response } from "express";
import { RoutesService } from "../services/routesService";

const routeService = new RoutesService();

export class RoutesController {
  async register(req: Request, res: Response) {
    const route = await routeService.register(req.body);

    return res.status(201).json(route);
  }

  async edit(req: Request, res: Response) {
    const token = await (routeService as unknown as {
      update(body: typeof req.body): Promise<unknown>;
    }).update(req.body);

    return res.json(token);
  }

  async delete(req: Request, res: Response) {
    const token = await (routeService as unknown as {
      delete(body: typeof req.body): Promise<unknown>;
    }).delete(req.body);

    return res.json(token);
  }

  async searchRoute(req: Request, res: Response) {
    const token = await (routeService as unknown as {
      searchRoute(body: typeof req.body): Promise<unknown>;
    }).searchRoute(req.body);

    return res.json(token);
  }
  
}