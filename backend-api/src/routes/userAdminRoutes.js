import { Router } from "express";
import { userAdminController } from "../controllers/userAdminController.js";
import { authenticate } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";
import { createUserValidator, updateUserValidator, updateUserStatusValidator } from "../validators/userAdminValidator.js";
import { handleValidation } from "../middleware/validationMiddleware.js";

const router = Router();

router.get("/", authenticate, authorizeRoles("ADMIN"), userAdminController.listUsers);
router.post("/", authenticate, authorizeRoles("ADMIN"), createUserValidator, handleValidation, userAdminController.createUser);
router.put("/:userId", authenticate, authorizeRoles("ADMIN"), updateUserValidator, handleValidation, userAdminController.updateUser);
router.put("/:userId/status", authenticate, authorizeRoles("ADMIN"), updateUserStatusValidator, handleValidation, userAdminController.updateUserStatus);

export default router;
