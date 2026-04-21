import jwt from "jsonwebtoken";
import { env } from "../config/env.js";
import { userRepository } from "../repositories/userRepository.js";

// verifies jwt token then loads the actual user from db
// sets req.user so controllers can use req.user._id, req.user.roles, etc.
// also blocks suspended/inactive users from doing anything
export function authenticate(req, res, next) {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({ success: false, message: "Missing or malformed Authorization header" });
    }

    const token = authHeader.split(" ")[1];

    try {
        const decoded = jwt.verify(token, env.jwtSecret);

        // load fresh user from db — we need real roles and current status
        // not just whatever was in the token at login time
        userRepository.findById(decoded.userId).then((user) => {
            if (!user) {
                return res.status(401).json({ success: false, message: "User no longer exists" });
            }

            // if account got suspended or deactivated after they logged in,
            // block them right here instead of letting them keep using the app
            if (user.accountStatus !== "ACTIVE") {
                return res.status(403).json({
                    success: false,
                    message: "Account is " + user.accountStatus.toLowerCase()
                });
            }

            // req.auth = raw jwt payload (kept for backward compat)
            // req.user = full mongoose doc with populated roles
            req.auth = decoded;
            req.user = user;
            next();
        }).catch(() => {
            return res.status(500).json({ success: false, message: "Failed to load user" });
        });
    } catch {
        return res.status(401).json({ success: false, message: "Invalid or expired token" });
    }
}
