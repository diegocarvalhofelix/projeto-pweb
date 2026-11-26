import multer from "multer";

export const upload = multer({
  // memoryStorage: o arquivo fica na memória (req.file.buffer) e de lá vai
  // para o Supabase Storage. Não gravamos nada em disco porque o disco do
  // Render é efêmero — a cada deploy os arquivos seriam perdidos.
  storage: multer.memoryStorage(),

  limits: {
    fileSize: 5 * 1024 * 1024,
  },

  fileFilter(req, file, callback) {
    const allowedTypes = ["image/png", "image/jpeg", "image/jpg"];

    if (!allowedTypes.includes(file.mimetype)) {
      return callback(new Error("Somente imagens são permitidas"));
    }

    callback(null, true);
  },
});