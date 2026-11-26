import { Request, Response, NextFunction } from "express";
import { prisma } from "../prisma/client";

export function permissionMiddleware(permissionName: string) {

  return async (req: Request, res: Response, next: NextFunction) => {
    const user = await prisma.user.findUnique({
      where: { id: req.user.userId },
      include: {
        role: { include: { permissions: { include: { permission: true } } } },
      },

    });
    
    if (!user?.role) {
      return res.status(403).json({ error: "Usuário sem role" });
    }

    const permissions = user.role.permissions.map(
      (item) => item.permission.name,
    );

    const hasPermission = permissions.includes(permissionName);
    if (!hasPermission) {
      return res.status(403).json({ error: "Sem permissão" });
    }
    
    next();
  };
}