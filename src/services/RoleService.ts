import { prisma } from "../prisma/client";
export class RoleService {
  async create(data: { name: string; description?: string }) {
    return prisma.role.create({
      data: {
        name: data.name,
        description: data.description,
      },
    });
  }
  async list() {
    return prisma.role.findMany({
      include: { permissions: { include: { permission: true } } },
    });
  }
  async addPermission(roleId: number, permissionId: number) {
    return prisma.rolePermission.create({ data: { roleId, permissionId } });
  }
  async assignRoleToUser(userId: number, roleId: number) {
    return prisma.user.update({ where: { id: userId }, data: { roleId } });
  }
}