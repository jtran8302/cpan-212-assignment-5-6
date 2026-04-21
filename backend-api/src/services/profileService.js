import { userRepository } from "../repositories/userRepository.js";
import { AppError } from "../utils/appError.js";
import { stripSensitiveUserFields } from "../utils/safeObject.js";
import { getUserRoleNames } from "../utils/roleHelper.js";

export const profileService = {
    async getOwnProfile(userId) {
        const user = await userRepository.findById(userId);
        if (!user) {
            throw new AppError("User not found", 404);
        }
        return stripSensitiveUserFields(user);
    },

    async updateOwnProfile(userId, updates) {
        const user = await userRepository.findById(userId);
        if (!user) {
            throw new AppError("User not found", 404);
        }

        // strip fields that users should never be able to change through profile edit
        delete updates.roles;
        delete updates.accountStatus;
        delete updates.username;
        delete updates.passwordHash;

        Object.assign(user.profile, updates);
        await user.save();

        return stripSensitiveUserFields(user);
    },

    async suspendOwnAccount(userId) {
        const user = await userRepository.findById(userId);
        if (!user) {
            throw new AppError("User not found", 404);
        }

        // admin cannot self-suspend
        const roles = getUserRoleNames(user);
        if (roles.includes("ADMIN")) {
            throw new AppError("Admin cannot suspend their own account", 403);
        }

        user.accountStatus = "SUSPENDED";
        await user.save();

        return stripSensitiveUserFields(user);
    }
};
