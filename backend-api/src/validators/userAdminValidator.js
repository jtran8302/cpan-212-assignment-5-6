import { body } from "express-validator";

export const createUserValidator = [
    body("username").notEmpty().isString().withMessage("Username is required"),
    body("password").notEmpty().isString().isLength({ min: 6 }).withMessage("Password must be at least 6 characters"),
    body("firstName").notEmpty().isString().withMessage("First name is required"),
    body("lastName").notEmpty().isString().withMessage("Last name is required"),
    body("email").notEmpty().isEmail().withMessage("Valid email is required"),
    body("phone").optional().isString(),
    body("city").optional().isString(),
    body("country").optional().isString(),
    body("userType").notEmpty().isString().withMessage("User type is required"),
    body("roles").isArray({ min: 1 }).withMessage("At least one role is required"),
    body("accountStatus").optional().isString()
];

export const updateUserValidator = [
    body("firstName").optional().isString(),
    body("lastName").optional().isString(),
    body("email").optional().isEmail(),
    body("phone").optional().isString(),
    body("city").optional().isString(),
    body("country").optional().isString(),
    body("accountStatus").optional().isString()
];

export const updateUserStatusValidator = [
    body("accountStatus").notEmpty().isString()
];
