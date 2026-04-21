import { User } from "../models/User.js";
import { Role } from "../models/Role.js";

// counts how many users currently have ADMIN role and ACTIVE status
// used to prevent platform lockout — spec says at least 1 active admin must always exist
export async function countActiveAdmins() {
    const adminRole = await Role.findOne({ name: "ADMIN" });
    if (!adminRole) return 0;

    return User.countDocuments({
        roles: adminRole._id,
        accountStatus: "ACTIVE"
    });
}

// checks if suspending/deactivating this specific user would remove the last active admin
// returns true = do NOT allow the status change
// returns false = safe to proceed
export async function isLastActiveAdmin(userId) {
    const adminRole = await Role.findOne({ name: "ADMIN" });
    if (!adminRole) return false;

    // check if this user even has admin role
    const user = await User.findById(userId);
    if (!user) return false;

    const userRoleIds = user.roles.map((r) => String(r));
    const isAdmin = userRoleIds.includes(String(adminRole._id));

    if (!isAdmin) return false;

    // if they are admin, check how many other active admins exist
    const activeAdminCount = await countActiveAdmins();

    // if only 1 active admin left and it's this user, block it
    return activeAdminCount <= 1;
}
