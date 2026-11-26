import { ShowTaskCoverService } from "../services/ShowTaskCoverService";
import { UploadTaskCoverService } from "../services/UploadTaskCoverService";
import { Request, Response } from "express";

export class TaskCoverController {
  async upload(req: Request, res: Response) {
    const service = new UploadTaskCoverService();

    const result = await service.execute({
      taskId: String(req.params.taskId),
      userId: String(req.user.userId),
      file: (req as Request & {
        file?: Parameters<UploadTaskCoverService["execute"]>[0]["file"];
      }).file,
    });

    return res.status(201).json(result);
  }

  async show(req: Request, res: Response) {
    const service = new ShowTaskCoverService();

    const cover = await service.execute({
      taskId: String(req.params.taskId),
      userId: req.user.userId,
    });

    return res.json(cover);
  }
}