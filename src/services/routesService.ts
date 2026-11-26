import { Route } from "../model/Route";
import { prisma } from "../prisma/client";
import { routeSchema } from "../schemas/route.schema";


// import { registerSchema, loginSchema } from "../schemas/auth.schema";
// import { ILogin, IRegister } from "@/model/Auth";

export class RoutesService {
    async register(data: Route) {
        const validatedData = routeSchema.parse(data);

        const routeExists = await prisma.route.findUnique({
            where: { id: validatedData.id },
        });

        if (routeExists) {
            throw new Error("Rota já existe");
        }


        const route = await prisma.route.create({
            data: { validatedData },
            select: { id: true, code: true, name: true, totalDistanceKm: true, createdAt: true },
        });

        return route;
    }


}