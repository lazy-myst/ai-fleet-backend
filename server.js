import express from "express";
import cors from "cors";
import routes from "./routes/indexRoutes.js";
import errorHandler from "./middlewares/errorHandler.js";
import { connectDB } from "./config/db.js";
import { getEnv } from "./utils/env.js";

connectDB();

const app = express();

app.use(
  cors({
    origin: "*",
  }),
);

app.use(
  express.json({
    limit: "50mb",
  }),
);

app.use(
  express.urlencoded({
    limit: "50mb",
    extended: true,
  }),
);

app.use(routes);

const PORT = getEnv("PORT") || 3000;

app.listen(PORT, () => {
  console.log(
    `🚀 ~ Server running in ${process.env.NODE_ENV} mode on port ${PORT}`,
  );
});

app.use(errorHandler);

export default app;
