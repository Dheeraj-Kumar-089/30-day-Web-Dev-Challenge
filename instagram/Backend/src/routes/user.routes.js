const express = require("express");
const userRouter = express.Router();
const userController = require("../controllers/user.controller.js");
const identifyUser = require("../middleware/auth.middleware.js");



/** 
@route POST /api/users/follow/:userid
@description Follow a user
@access Private
**/


userRouter.post("/follow/:username",identifyUser,userController.followUserController)


/** 
@route POST /api/users/follow/:userid
@description unfollow a user
@access Private
**/


userRouter.post("/unfollow/:username",identifyUser,userController.unfollowUserController)





module.exports = userRouter;