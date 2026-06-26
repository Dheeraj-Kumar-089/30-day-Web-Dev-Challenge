const express = require("express")
const upload = require("../middlewares/upload.middleware")
const songController = require("../controllers/song.controller")


const router = express.Router()

/**
 * POST /api/songs/
 */
router.post("/", upload.single("song"), songController.uploadSong)  // here upload.single("song") is a middleware that will handle the file upload on server, and then pass the file to the controller

router.get('/', songController.getSong)

module.exports = router