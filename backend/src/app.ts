import express, {Request, Response} from "express";
import morgan from "morgan";
import cors from "cors";

import bridgeRoutes from "./routes/bridge.routes";

import transactionRoutes from "./routes/transaction.routes";

const app = express();

app?.use(express?.json());
app?.use(express.urlencoded({extended: true}));
app?.use(morgan("dev"));
app?.use(cors());

app?.use("/api/v1/jumbobridge", bridgeRoutes);
app.use("/api/v1/jumbobridge", transactionRoutes);

app?.get("/", (req: Request, res: Response) => {res?.json({message: "🟢 JumboBridge API is running"})});

export default app;

