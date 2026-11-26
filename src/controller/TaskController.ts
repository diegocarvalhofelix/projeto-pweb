import { TaskService } from "../services/TaskService";
import { Request, Response } from "express";

const taskService = new TaskService();

export class TaskController {
  async create(req: Request, res: Response) {
    const userId = req.user.userId;

    const task = await taskService.create(userId, req.body);

    return res.status(201).json(task);
  }

  async list(req: Request, res: Response) {
    const userId = req.user.userId;

    const tasks = await taskService.list(userId);

    return res.json(tasks);
  }

  async findById(req: Request, res: Response) {
    const userId = req.user.userId;

    const id = Number(req.params.id);

    const task = await taskService.findById(id, userId);

    return res.json(task);
  }

  async update(req: Request, res: Response) {
    const userId = req.user.userId;

    const id = Number(req.params.id);

    const task = await taskService.update(id, userId, req.body);

    return res.json(task);
  }

  async delete(req: Request, res: Response) {
    const userId = req.user.userId;

    const id = Number(req.params.id);

    await taskService.delete(id, userId);

    return res.status(204).send();
  }
}