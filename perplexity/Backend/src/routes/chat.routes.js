import {Router} from "express";
import { deleteChat, getChats, getMessages, sendMessage } from "../controllers/chat.controller.js";
import { authUser } from "../middlewares/auth.middleware.js";

const chatRouter = Router();

chatRouter.post("/message", authUser, sendMessage);  //only logged in users can send messages, so we will add authentication middleware later


chatRouter.get("/", authUser, getChats);  


chatRouter.get("/:chatId/messages", authUser, getMessages);

chatRouter.delete("/delete/:chatId",authUser,deleteChat)


export default chatRouter;