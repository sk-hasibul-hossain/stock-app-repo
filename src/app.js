import express from "express";
import cosrs from "cors";
import signalRoutes from "./routes/signal.routes.js";

const app = express();

app.use(express.json());
app.use(cosrs());
app.use("/api", signalRoutes);

export default app;
