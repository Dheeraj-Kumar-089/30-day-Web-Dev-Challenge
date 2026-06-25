const express = require("express");
const userModel = require("../models/user.model.js");
const authRouter = express.Router();
const jwt = require("jsonwebtoken");
const crypto = require("crypto");


/**
 * /api/auth/register
 */


authRouter.post("/register", async (req, res) => {
    const { name, email, password } = req.body;

    const isUserAlreadyExist = await userModel.findOne({ email });

    if (isUserAlreadyExist) {
        return res.status(409).json({
            message: "Email Already Registered! Please Enter new email"
        });
    }

    const hash = crypto.createHash("sha256").update(password).digest("hex");

    const user = await userModel.create({
        name, email, password: hash
    });

    const token = jwt.sign({
        id: user._id,
    },
        process.env.JWT_SECRET,{expiresIn:"1h"}
    );

    res.cookie("jwt_token", token);

    res.status(201).json({
        message: "user registered successfully",
    });

});


/**
 * POST /api/auth/login
 */

authRouter.post("/login", async (req, res) => {
    const { email, password } = req.body;

    const user = await userModel.findOne({ email });

    if (!user) {
        return res.status(404).json({
            message: "User Not Found with this email address"
        });
    }

    const isPasswordMatched = user.password === crypto.createHash("sha256").update(password).digest("hex");

    if (!isPasswordMatched) {
        return res.status(401).json({
            message: "Invalid password"
        });
    }

    const token = jwt.sign({
        id: user._id,
    },process.env.JWT_SECRET,{expiresIn:"1h"}
    );


    res.cookie("jwt_token", token);

    res.status(200).json({
        message: "user logged in",
    });

});



authRouter.get("/api/get-me", async (req, res) => {
    
    const token = req.cookies.token;


    const decoded = jwt.verify(token,process.env.JWT_SECRET);

    const user = await userModel.findById(decoded.id);

    res.status(200).json({
        name:user.name,
        email:user.email
    })
});





module.exports = authRouter;