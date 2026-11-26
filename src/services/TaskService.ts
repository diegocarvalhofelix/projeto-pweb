import { prisma } from "../prisma/client";

type CreateTaskBody = Omit<Parameters<typeof prisma.task.create>[0]["data"], "userId">;
type UpdateTaskBody = Omit<Parameters<typeof prisma.task.update>[0]["data"], "id" | "userId">;

export class TaskService {
  async create(userId: number, data: CreateTaskBody) {
    const task = await prisma.task.create({
      data: {
        ...data,
        userId,
      },
    });

    return task;
  }

  async list(userId: number) {
    const tasks = await prisma.task.findMany({
      where: {
        userId: userId,
      },
    });

    return tasks;
  }

  async findById(id: number, userId: number) {
    const task = await prisma.task.findFirst({
      where: {
        id,
        userId,
      },
    });

    if (!task) {
      throw new Error("Task não encontrada");
    }

    return task;
  }

  async update(id: number, userId: number, data: UpdateTaskBody) {
    await this.findById(id, userId);

    const updatedTask = await prisma.task.update({
      where: {
        id,
      },
      data,
    });

    return updatedTask;
  }

  async delete(id: number, userId: number) {
    await this.findById(id, userId);

    await prisma.task.delete({
      where: {
        id,
      },
    });
  }
}