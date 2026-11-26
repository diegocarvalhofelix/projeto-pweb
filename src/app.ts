
import express, { Request, Response } from "express";
import { authRoutes } from "./routes/auth.routes";

const app = express();

app.use(express.json());

app.get("/", (request: Request, response: Response) => {
    return response.status(200).json({
        message: "Deu certo"
    })
})

app.use(authRoutes);

export default app;