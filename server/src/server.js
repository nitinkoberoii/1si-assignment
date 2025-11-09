import express from "express";
import cors from "cors";
import morgan from "morgan";
import "dotenv/config";
import { connectDB } from "./db/connect.js";
import productRoutes from "./routes/products.routes.js";
import { notFound } from "./middlewares/notFound.js";
import { errorHandler } from "./middlewares/error.js";

const app = express();
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

app.get("/", (req, res) => res.send("Backend API running ✅"));
app.use("/api/products", productRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;

if (process.env.NODE_ENV !== "production") {
  const PORT = process.env.PORT || 4000;
  connectDB(process.env.MONGO_URI).then(() => {
    app.listen(PORT, () =>
      console.log(`🚀 Local backend running on port ${PORT}`)
    );
  });
}
