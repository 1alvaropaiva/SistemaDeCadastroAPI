import express, { Request, Response } from "express";
import cors from "cors";
import helmet from "helmet";
import dotenv from 'dotenv';
import { userRoute } from "./routes/userRoutes";
import { setupSwagger } from "./swagger";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 7777;

app.use(cors());
app.use(helmet());
app.use(express.json());
setupSwagger(app);

app.use('/user', userRoute);

app.get("/", (req: Request, res: Response) => {
  res.json({ message: "server online" });
});

app.listen(PORT, () => {
  console.log(`server rodando em http://localhost:${PORT}`);
  console.log(`documentação swagger http://localhost:${PORT}/api-docs`);
});