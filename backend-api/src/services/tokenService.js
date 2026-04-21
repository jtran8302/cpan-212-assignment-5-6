import jwt from "jsonwebtoken";
import { env } from "../config/env.js";
import { getUserRoleNames } from "../utils/roleHelper.js";

export const tokenService = {
    generateAccessToken(user) {
        // embed role names ("ADMIN", "CUSTOMER") not ObjectIds
        // frontend needs these to show/hide nav items right after login
        const roleNames = getUserRoleNames(user);

        return jwt.sign(
            {
                userId: String(user._id),
                username: user.username,
                roles: roleNames
            },
            env.jwtSecret,
            { expiresIn: env.jwtExpiresIn }
        );
    }
};
