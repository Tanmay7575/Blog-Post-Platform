import { Router } from "express";
import verifyToken from "../middleware/verifyToken.js";
import {
  register,
  login,
  forgotPassword,
  resetPassword,
  getAllUser,
  logout,
} from "../controllers/userController.js";

const router = Router();

router
  .post("/register", register)
  .post("/login", login)
  .post("/forgot-password", forgotPassword)
  .post("/reset-password/:token", resetPassword)
  .post("/logout", logout);

router.get("/", getAllUser);

router.get("/validate_token", verifyToken,async (req, res) => {
  res.status(200).json({ userId: req.userId, role: req.role });
});

export default router;