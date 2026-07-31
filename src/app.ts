import express from "express";
import cors from "cors";
import routes from "./routes/index";
import errorHandler from "./middlewares/errorHandler";
import path from "path";
const app = express();

// CORS settings (adjust for production)
const corsOptions = {
  origin: "*",
  credentials: true,
};
app.use(cors(corsOptions));

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/api/v1/", routes);
app.use(
  "/Uplodeees/Advertismentsss",
  express.static(path.join(__dirname, "../Uplodeees/Advertismentsss"))
);

// handle error 
app.use(errorHandler)

export default app;
