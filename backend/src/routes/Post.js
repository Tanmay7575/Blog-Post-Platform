import { Router } from "express";
import verifyToken from "../middleware/verifyToken.js";
import {
  createBlog,
  getBlog,
  getBlogById,
  updateBlog,
  likeBlog,
  deleteBlog,
} from "../controllers/postController.js";

const router = Router();

router.post("/createPost", verifyToken, createBlog);

router.get("/", getBlog).get("/:id", getBlogById);

router
  .put("/:id", verifyToken, updateBlog)
  .put("/:id/like", verifyToken, likeBlog);

router.delete("/:id", verifyToken, deleteBlog);

export default router;
