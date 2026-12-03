
import express, { Request, Response } from "express";
import { authRoutes } from "./routes/auth.routes";
import { permissionRouter } from "./routes/permission.routes";
import { roleRouter } from "./routes/role.routes";
import { routesRoutes } from "./routes/routes.routes";
import { tasksRouter } from "./routes/tasks.routes";

const app = express();

app.use(express.json());

app.use(authRoutes);
app.use(permissionRouter)
app.use(roleRouter)
app.use(routesRoutes)
app.use(tasksRouter)

export default app;