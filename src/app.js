import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import errorMiddleware from "./middlewares/error.middleware.js";
import mainRouter from "./routes/index.route.js";

const app = express();

// Group middleware
app.use(cors());         // protect server
app.use(helmet());       //  protect
app.use(morgan("dev"));  // log
app.use(express.json()); // แปลง JSON ให้เป็น javascript object >> req.body

const BASE_URL = "/api/v1";

// router
app.use(`${BASE_URL}`, mainRouter);


// error not found
app.use()

// error default
app.use(errorMiddleware);


export default app;