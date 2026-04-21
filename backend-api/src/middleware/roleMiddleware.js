import { getUserRoleNames } from "../utils/roleHelper.js";

// checks if logged-in user has at least one of the required roles
// handles both populated role objects ({name: "ADMIN"}) and plain strings ("ADMIN")
// always use authenticate middleware before this
export function authorizeRoles(...allowedRoles) {
    return (req, res, next) => {
        const userRoles = getUserRoleNames(req.user);
        const hasRole = userRoles.some((role) => allowedRoles.includes(role));

        if (!hasRole) {
            return res.status(403).json({ success: false, message: "Forbidden" });
        }

        next();
    };
}
