import { Request, Response, NextFunction } from "express";

import jwt from "jsonwebtoken";

declare module "jsonwebtoken" {
  interface JwtPayload {
    userId: number;
    roleId: number | null;
  }

  const jwt: {
    verify(token: string, secret: string | Buffer): JwtPayload;
  };

  export default jwt;
}


export function authMiddleware(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({ error: "Token não enviado" });
  }

  const [, token] = authHeader.split(" ");

  const secret = process.env.JWT_SECRET;

  if (!secret) {
    throw new Error("JWT_SECRET não definida");
  }

  try {
    const decoded = jwt.verify(token!, process.env.JWT_SECRET!) as {
      userId: number;
      roleId: number | null;
    };

    req.user = decoded;
    next();
  } catch {
    return res.status(401).json({ error: "Token inválido" });
  }
}