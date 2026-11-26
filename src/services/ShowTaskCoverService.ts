import { prisma } from "../prisma/client";

interface IRequest {
  taskId: string;
  userId: number;
}

export class ShowTaskCoverService {
  async execute({ taskId, userId }: IRequest) {
    const task = await prisma.task.findFirst({
      where: {
        id: Number(taskId),
        userId,
      },
      include: {
        coverImage: true,
      },
    });

    if (!task) {
      throw new Error("Tarefa não encontrada");
    }

    if (!task.coverImage) {
      throw new Error("Imagem não encontrada");
    }

    // A imagem agora mora no Supabase Storage: devolvemos a URL pública
    // em vez de um caminho de arquivo no disco.
    return {
      url: task.coverImage.path,
      originalName: task.coverImage.originalName,
      mimeType: task.coverImage.mimeType,
      size: task.coverImage.size,
    };
  }
}