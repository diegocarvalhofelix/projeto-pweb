import crypto from "crypto";
import path from "path";
import { prisma } from "../prisma/client";

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey =
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY;
const STORAGE_BUCKET = process.env.SUPABASE_STORAGE_BUCKET;

if (!supabaseUrl || !supabaseKey || !STORAGE_BUCKET) {
  throw new Error("Configuração do Supabase incompleta");
}
const storageBucket = STORAGE_BUCKET;

interface IRequest {
  taskId: string;
  userId: string;
  file?: {
    originalname: string;
    mimetype: string;
    buffer: Buffer;
    size: number;
  };
}

export class UploadTaskCoverService {
  async execute({ taskId, userId, file }: IRequest) {
    if (!file) {
      throw new Error("Arquivo obrigatório");
    }

    const task = await prisma.task.findFirst({
      where: {
        id: Number(taskId),
        userId: Number(userId),
      },
    });

    if (!task) {
      throw new Error("Tarefa não encontrada");
    }

    // Nome único, sem espaços/acentos, mantendo só a extensão original
    const hash = crypto.randomBytes(10).toString("hex");
    const extension = path.extname(file.originalname).toLowerCase();
    const filename = `${hash}${extension}`;

    // 1) Envia o arquivo para o Supabase Storage via API REST
    const storageUrl = `${supabaseUrl!.replace(/\/$/, "")}/storage/v1/object/${encodeURIComponent(storageBucket)}/${encodeURIComponent(filename)}`;
    const response = await fetch(storageUrl, {
      method: "POST",
      headers: {
        apikey: supabaseKey!,
        Authorization: `Bearer ${supabaseKey}`,
        "Content-Type": file.mimetype,
        "x-upsert": "false",
      },
      body: file.buffer as unknown as BodyInit,
    });

    if (!response.ok) {
      const message = await response.text();
      throw new Error(`Erro ao enviar imagem: ${message || response.statusText}`);
    }

    // 2) Pega a URL pública do arquivo recém-enviado
    const publicUrl = `${supabaseUrl!.replace(/\/$/, "")}/storage/v1/object/public/${encodeURIComponent(storageBucket)}/${encodeURIComponent(filename)}`;

    // 3) Salva os metadados no banco (path = URL pública da imagem)
    const uploadedFile = await prisma.file.create({
      data: {
        filename,
        originalName: file.originalname,
        mimeType: file.mimetype,
        size: file.size,
        path: publicUrl,
      },
    });

    await prisma.task.update({
      where: {
        id: Number(taskId),
      },
      data: {
        coverImage: {
          connect: { id: uploadedFile.id },
        },
      },
    });

    return uploadedFile;
  }
}