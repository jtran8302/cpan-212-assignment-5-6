import bcrypt from "bcryptjs";
import { userRepository } from "../repositories/userRepository.js";
import { tokenService } from "./tokenService.js";
import { AppError } from "../utils/appError.js";
import { stripSensitiveUserFields } from "../utils/safeObject.js";
import { getUserRoleNames } from "../utils/roleHelper.js";

export const authService = {
    async login(username, password) {
        const user = await userRepository.findByUsername(username);

        if (!user) {
            throw new AppError("Invalid credentials", 401);
        }

        // block suspended/inactive users from logging in
        if (user.accountStatus !== "ACTIVE") {
            throw new AppError("Account is " + user.accountStatus.toLowerCase(), 403);
        }

        const validPassword = await bcrypt.compare(password, user.passwordHash);
        if (!validPassword) {
            throw new AppError("Invalid credentials", 401);
        }

        const token = tokenService.generateAccessToken(user);

        // build a clean user object for the frontend
        // roles need to be name strings not ObjectIds so sidebar can check them
        const safeUser = stripSensitiveUserFields(user);
        safeUser.roles = getUserRoleNames(user);

        return {
            token,
            user: safeUser
        };
    }
};
