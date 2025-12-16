import express from "express";
import dotenv from "dotenv";
dotenv.config();
const app = express();
import { dbConnect } from "./config/dbConnect.js";

import cors from "cors";
import authRoutes from "./routes/routes.js";
app.use(express.json());
app.use(cors());

const port = process.env.PORT || 8080;

app.use("/api/auth", authRoutes);

app.listen(port, () => {
  dbConnect();
  console.log(`server is running ${port}`);
});
