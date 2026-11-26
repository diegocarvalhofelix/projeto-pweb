import { prisma } from "../prisma/client";

import bcrypt from "bcryptjs";
import { createHmac } from "crypto";
import { ILogin, IRegister } from "../model/Auth";

function base64UrlEncode(value: string) {
  return Buffer.from(value)
    .toString("base64")
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");
}

export class AuthService {
  async register(data: IRegister) {
    const validatedData = data;

    const userExists = await prisma.user.findUnique({
      where: { email: validatedData.email },
    });

    if (userExists) {
      throw new Error("Usuário já existe");
    }

    const hashedPassword = await bcrypt.hash(validatedData.password, 10);

    const user = await prisma.user.create({
      data: { ...validatedData, password: hashedPassword },
      select: { id: true, name: true, email: true, createdAt: true },
    });

    return user;
  }

  async login(data: ILogin) {
    const validatedData = data;

    const user = await prisma.user.findUnique({
      where: { email: validatedData.email },
      include: {
        role: {
          include: {
            permissions: {
              include: {
                permission: true,
              },
            },
          },
        },
      },
    });

    if (!user) {
      throw new Error("Email ou senha inválidos");
    }

    const passwordMatch = await bcrypt.compare(
      validatedData.password,
      user.password,
    );

    if (!passwordMatch) {
      throw new Error("Email ou senha inválidos");
    }

    const permissions =
      user.role?.permissions.map(
        (item: { permission: { name: string } }) => item.permission.name,
      ) || [];

    const secret = process.env.JWT_SECRET;
    if (!secret) {
      throw new Error("JWT_SECRET não configurado");
    }

    const issuedAt = Math.floor(Date.now() / 1000);
    const header = base64UrlEncode(JSON.stringify({ alg: "HS256", typ: "JWT" }));
    const payload = base64UrlEncode(
      JSON.stringify({
        userId: user.id,
        roleId: user.roleId,
        permissions,
        iat: issuedAt,
        exp: issuedAt + 24 * 60 * 60,
      }),
    );
    const unsignedToken = `${header}.${payload}`;
    const signature = createHmac("sha256", secret)
      .update(unsignedToken)
      .digest("base64")
      .replace(/=/g, "")
      .replace(/\+/g, "-")
      .replace(/\//g, "_");
    const token = `${unsignedToken}.${signature}`;
    return {
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role?.name,
        permissions,
      },
      token,
    };
  }
}