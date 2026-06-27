import { body, validationResult } from "express-validator";


function validateRequest(req, res, next) {

    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    next();

}



// body is an express-validator method which is used to validate the request body
// isEmail() is an express-validator method which is used to validate the email
// notEmpty() is an express-validator method which is used to validate the not empty
// matches() is an express-validator method which is used to validate the matches
// isLength() is an express-validator method which is used to validate the length
// isBoolean() is an express-validator method which is used to validate the boolean

export const validateRegisterUser = [
    body("email")
        .isEmail().withMessage("Invalid email format"),
    body("contact")
        .notEmpty().withMessage("Contact is required")
        .matches(/^\d{10}$/).withMessage("Contact must be a 10-digit number"),  // regex is here to input the 10 digit number only
    body("password")
        .isLength({ min: 6 }).withMessage("Password must be at least 6 characters long"),
    body("fullname")
        .notEmpty().withMessage("Full name is required")
        .isLength({ min: 3 }).withMessage("Full name must be at least 3 characters long"),
    body("isSeller")
        .isBoolean().withMessage("isSeller must be a boolean value"),
    validateRequest
]

export const validateLoginUser = [
    body("email")
        .isEmail().withMessage("Invalid email format"),
    body("password")
        .notEmpty().withMessage("Password is required"),
    validateRequest
]