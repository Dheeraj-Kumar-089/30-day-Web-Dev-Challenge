import express from "express";
import cookieParser from "cookie-parser";
import authRouter from "./routes/auth.routes.js";
import morgan from "morgan";
import cors from "cors";
import chatRouter from "./routes/chat.routes.js";

const app = express();



//Middlewares
app.use(express.json()); // to parase json data
app.use(express.urlencoded({ extended: true })); // to parase url encoded data
app.use(cookieParser()); // to parase cookies
app.use(morgan("dev")); // to log the requests in the console
app.use(cors({
    origin: "http://localhost:5173", 
    credentials: true, 
    methods: ["GET", "POST", "PUT", "DELETE"],
}))


//Health check
app.get("/", (req, res) => {
    res.json({
        message: "Server is running"
    });
});


//Routes
app.use("/api/auth",authRouter);
app.use("/api/chats",chatRouter);

export default app;