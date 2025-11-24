import { Router } from "express";
import verifyToken from "../middleware/verifyToken.js";
import {
  getRatingByPostId,
  postRating,
} from "../controllers/ratingController.js";

const router = Router();

router.post("/:postId", verifyToken, postRating);

router.get("/:postId", getRatingByPostId);

export default router;
