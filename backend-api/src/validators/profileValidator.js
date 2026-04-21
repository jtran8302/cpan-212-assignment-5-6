import { body } from "express-validator";

export const updateOwnProfileValidator = [
    body("firstName").optional().isString().notEmpty().withMessage("First name cannot be empty"),
    body("lastName").optional().isString().notEmpty().withMessage("Last name cannot be empty"),
    body("email").optional().isEmail().withMessage("Must be a valid email"),
    body("phone").optional().isString(),
    body("city").optional().isString(),
    body("country").optional().isString()
];
