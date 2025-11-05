import express from "express";
import cors from "cors";
import morgan from "morgan";
import userRoutes from "./routes/userRoutes";

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

app.get("/", (_, res) => res.send("Ghioon Backend is running"));

app.use("/api/users", userRoutes);

// basic error handler
app.use((err: any, req: express.Request, res: express.Response, next: any) => {
  console.error(err);
  res.status(500).json({ message: "Server error" });
});

export default app;
