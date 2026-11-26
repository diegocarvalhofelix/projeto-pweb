import { z } from "zod";

// ------------------------------------------------------
// ENUMS
// ------------------------------------------------------

export const shiftSchema = z.enum(["MORNING", "AFTERNOON", "NIGHT", "FULL_TIME"], {
    error: "Selecione um turno válido (Manhã, Tarde, Noite ou Integral)",
});

// ------------------------------------------------------
// SCHEMA PRINCIPAL: ROUTE (Criação)
// ------------------------------------------------------

export const createRouteSchema = z.object({
    code: z
        .string({ error: "O código da rota é obrigatório" })
        .min(1, "O código da rota não pode estar vazio")
        .max(50, "O código deve ter no máximo 50 caracteres"),

    name: z
        .string({ error: "O nome da rota é obrigatório" })
        .min(3, "O nome da rota deve ter pelo menos 3 caracteres")
        .max(100, "O nome deve ter no máximo 100 caracteres"),

    totalDistanceKm: z
        .number({ error: "A distância total deve ser um número válido" })
        .positive("A distância total deve ser maior que zero"),

    estimatedTimeMin: z
        .number({ error: "O tempo estimado deve ser um número válido" })
        .int("O tempo estimado deve ser um número inteiro em minutos")
        .positive("O tempo estimado deve ser maior que zero"),

    shift: shiftSchema,

    // Chaves estrangeiras opcionais / anuláveis
    vehicleId: z.uuid("ID do veículo inválido").nullable().optional(),
    driverId: z.uuid("ID do motorista inválido").nullable().optional(),
    monitorId: z.uuid("ID do monitor inválido").nullable().optional(),
});

// ------------------------------------------------------
// SCHEMA DE ATUALIZAÇÃO (Todos os campos opcionais)
// ------------------------------------------------------

export const updateRouteSchema = createRouteSchema.partial();

// ------------------------------------------------------
// SCHEMA COMPLETO (Incluindo dados retornados do banco)
// ------------------------------------------------------

export const routeSchema = createRouteSchema.extend({
    id: z.uuid(),
    createdAt: z.coerce.date(),
    updatedAt: z.coerce.date(),
});

// ------------------------------------------------------
// TIPOS INFERIDOS DO ZOD
// ------------------------------------------------------

export type CreateRouteInput = z.infer<typeof createRouteSchema>;
export type UpdateRouteInput = z.infer<typeof updateRouteSchema>;
export type Route = z.infer<typeof routeSchema>;
