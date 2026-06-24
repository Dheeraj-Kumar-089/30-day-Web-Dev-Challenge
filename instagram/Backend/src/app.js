
const express = require("express");
const cookieParser = require("cookie-parser");
const app = express();
const cors = require("cors");


app.use(express.json());
app.use(cookieParser());
app.use(cors({
    credentials: true,
    origin: "http://localhost:5173"
}));

/* require routes */
const authRouter = require("./routes/auth.route.js");
const postRouter = require("./routes/post.route.js");
const userRouter = require("./routes/user.routes.js");

/* using routes */
app.use("/api/auth", authRouter);
app.use("/api/posts", postRouter);
app.use("/api/users", userRouter);




module.exports = app;