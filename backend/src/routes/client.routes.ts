
import { Router } from "express";
import {
  generateClientAccessCodeController,
} from "../controllers/client.controller";

import { authenticateToken } from "../middleware/auth.middleware";
import { authorizeRoles } from "../middleware/role.middleware";

const router = Router();

// Authentication required
router.use(authenticateToken);

// Only Managers can generate client access codes
router.use(authorizeRoles("MANAGER"));

router.post(
  "/access-code",
  generateClientAccessCodeController
);

export default router;
