import { createHmac } from "node:crypto";

export function generateToken(
  userId: number,
  roleId: number | null,
  permissions: string[],
) {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error("JWT_SECRET não definida");
  }

  const now = Math.floor(Date.now() / 1000);

  const header = Buffer.from(JSON.stringify({ alg: "HS256", typ: "JWT" })).toString("base64url");

  const payload = Buffer.from(
    JSON.stringify({ userId, roleId, permissions, iat: now, exp: now + 86400 }),
  ).toString("base64url");
  
  const unsignedToken = `${header}.${payload}`;

  const signature = createHmac("sha256", secret).update(unsignedToken).digest("base64url");


  return `${unsignedToken}.${signature}`;
}