import express from "express";
import bodyParser from "body-parser";
import cookieParser from "cookie-parser";
import cors from "cors";
import rateLimit from "express-rate-limit";
import morgan from "morgan";
import db from "./lib/db";


const app = express();
app.use(bodyParser.json());
app.use(cookieParser());
app.use(cors());
app.use(morgan("dev"));

// Apply rate limiting
const lintier = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: (req: any) => (req.user ? 1000 : 100),
  message: { error: "Too many requests, please try again later." },
  standardHeaders: true,
  legacyHeaders: false,
});

db.connect(eror => {
  if (eror) {
    console.error("Error connecting to the database:", eror);
    return;
  }
    console.log("Connected to the database.");
})


app.use(lintier);

app.get("/", (req, res) => {
  res.status(200).json({
    message: "Server is running!",
    timestamp: new Date().toISOString(),
  });
})

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});