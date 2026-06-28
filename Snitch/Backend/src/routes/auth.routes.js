import { Router } from "express";
import { validateLoginUser, validateRegisterUser } from "../validators/auth.validator.js";
import { googleCallback,getMe, login, register } from "../controllers/auth.controller.js";
import passport from "passport";
import { config } from "../config/config.js";
import { authenticateUser } from "../middlewares/auth.middleware.js";

const router = Router()

router.post('/register', validateRegisterUser, register);

router.post('/login', validateLoginUser, login);


// /api/auth/google
router.get("/google",
    passport.authenticate("google", { scope: [ "profile", "email" ] }))


    
router.get("/google/callback",
    passport.authenticate("google", {    // this line will send the auth code to google and then finally bring back the user's data from google and store it in req.user
        session: false,
        failureRedirect: config.NODE_ENV == "development" ? "http://localhost:5173/login" : "/login"
    }),
    googleCallback,
)


/**
 * @route GET /api/auth/me
 * @description Get the authenticated user's profile
 * @access Private
 */
router.get('/me',authenticateUser, getMe)



export default router
