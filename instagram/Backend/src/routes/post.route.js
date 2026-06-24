const express = require("express");
const postRouter = express.Router()
const postController = require("../controllers/post.controller.js")
const multer = require("multer")
const upload = multer({ storage: multer.memoryStorage() })
const identifyUser = require("../middleware/auth.middleware.js")


// /

// req.body = {caption ,image-file} . image is the name using which file is sent
/** 
@route POST api/posts/ [protected]
@description create a post with the content and image(optional) provided in the  
**/

postRouter.post("/",upload.single("image"),identifyUser,postController.createPostController);


/** 
@route GET api/posts/ [protected]
@description get all the posts created by the user that the request come from. also
**/
postRouter.get("/",identifyUser,postController.getPostController);

/** 
@route GET api/posts/details/:postid [protected]
@description return an detail about specific post with the id. also check whether
**/
postRouter.get("/details/:postId",identifyUser,postController.getPostDetailsController);



/** 
@route POST api/posts/like/:postid [protected]
@description like a post with the id provided in the request params.
**/
postRouter.post("/like/:postId",identifyUser,postController.likePostController);

postRouter.post("/unlike/:postId",identifyUser,postController.unlikePostController);



/** 
@route GET api/posts/feed
@description get all the post created in the database
@access private
**/
postRouter.get("/feed",identifyUser,postController.getFeedController);



module.exports = postRouter;



