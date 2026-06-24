const jwt = require("jsonwebtoken");
const userModel = require('../models/user.model')
const bcrypt = require("bcryptjs");



 async function registerController(req, res){
    const { username, email, password, bio, profileImage } = req.body;

    const isUserAlreadyExist = await userModel.findOne({
        $or: [{
            email
        },
        {
            username
        }
        ]
    });

    if (isUserAlreadyExist) {
        return res.status(409).json({
            message: (isUserAlreadyExist.email == email) ? "Email already exists" : "Username already exists"
        });
    }


    const hash = await bcrypt.hash(password,10);

    const user = await userModel.create({
        username,
        email,
        password: hash,
        bio,
        profileImage
    });

    const token = jwt.sign({
        id: user._id,
        username: user.username
    }, process.env.JWT_SECRET, { expiresIn: "1d" });

    res.cookie("token", token);

    res.status(201).json({
        message: "user registered successfully",
        user: {
            email: user.email,
            username: user.username,
            bio: user.bio,
            profileImage: user.profileImage

        }
    });
}


async function loginController(req, res){
    const { username, email, password } = req.body;


    const user = await userModel.findOne({
        $or: [
            {
                username: username
            }, {
                email: email
            }
        ]
    }).select("+password");  //force to read the password also as it is required during login

    if (!user) {
        res.status(404).json({
            message: "User Not Found with this email address"
        });
    }

    const isPasswordValid = await bcrypt.compare(password,user.password); // doning the work of both hasing and compare

    // const hash = crypto.createHash("sha256").update(password).digest("hex");

    // const isPasswordValid = user.password === hash;


    if (!isPasswordValid) {
        return res.status(401).json({
            message: "Invalid password"
        });
    }

    const token = jwt.sign({
        id: user._id,
        username: user.username
    }, process.env.JWT_SECRET, { expiresIn: "1d" });

    res.cookie("token", token);

    res.status(200).json({
        message: "user logged in successfully",
        user: {
            username: user.username,
            email: user.email,
            bio: user.bio,
            profileImage: user.profileImage

        }
    });

}


async function getMeController(req,res){
    const userId = req.user.id

    const user = await userModel.findById(userId);

    res.status(200).json({
        user:{
            username: user.username,
            email:user.email,
            bio:user.bio,
            profileImage:user.profileImage
        }
    })
}



module.exports = {
    registerController,
    loginController,
    getMeController
}