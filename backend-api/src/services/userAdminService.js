import bcrypt from "bcryptjs";
import { userRepository } from "../repositories/userRepository.js";
import { roleRepository } from "../repositories/roleRepository.js";
import { AppError } from "../utils/appError.js";
import { stripSensitiveUserFields } from "../utils/safeObject.js";
import { isLastActiveAdmin } from "../utils/adminSafetyCheck.js";
import { ACCOUNT_STATUSES } from "../constants/accountStatuses.js";

export const userAdminService = {
    async listUsers() {
        const users = await userRepository.findAll();
        return users.map(stripSensitiveUserFields);
    },

    async createUser(data) {
        // check duplicate username
        const existing = await userRepository.findByUsername(data.username);
        if (existing) {
            throw new AppError("Username already exists", 409);
        }

        // validate roles exist
        const validRoles = await roleRepository.findByNames(data.roles);
        if (validRoles.length !== data.roles.length) {
            throw new AppError("One or more roles are invalid", 400);
        }

        // hash password
        const passwordHash = await bcrypt.hash(data.password, 10);

        const user = await userRepository.create({
            username: data.username,
            passwordHash,
            accountStatus: data.accountStatus || "ACTIVE",
            roles: validRoles.map((r) => r._id),
            profile: {
                firstName: data.firstName,
                lastName: data.lastName,
                email: data.email,
                phone: data.phone,
                city: data.city,
                country: data.country,
                userType: data.userType
            }
        });

        return stripSensitiveUserFields(user);
    },

    async updateUser(userId, data) {
        const user = await userRepository.findById(userId);
        if (!user) {
            throw new AppError("User not found", 404);
        }

        // update profile fields if provided
        const profileFields = ["firstName", "lastName", "email", "phone", "city", "country", "userType"];
        for (const field of profileFields) {
            if (data[field] !== undefined) {
                user.profile[field] = data[field];
            }
        }

        // update account status if provided
        if (data.accountStatus) {
            user.accountStatus = data.accountStatus;
        }

        await user.save();
        return stripSensitiveUserFields(user);
    },

    async updateUserStatus(userId, accountStatus) {
        // validate status value
        const validStatuses = Object.values(ACCOUNT_STATUSES);
        if (!validStatuses.includes(accountStatus)) {
            throw new AppError("Invalid account status. Must be: " + validStatuses.join(", "), 400);
        }

        // safety check — dont suspend last active admin
        if (accountStatus !== "ACTIVE") {
            const lastAdmin = await isLastActiveAdmin(userId);
            if (lastAdmin) {
                throw new AppError("Cannot suspend the last active admin", 400);
            }
        }

        const user = await userRepository.updateById(userId, { accountStatus });
        if (!user) {
            throw new AppError("User not found", 404);
        }
        return stripSensitiveUserFields(user);
    }
};
