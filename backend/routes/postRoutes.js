import express from "express";
import {
  createPost,
  getPosts,
  getSinglePost,
  updatePost,
  deletePost,
} from "../controllers/postController.js";

import { protect } from "../middleware/authMiddleware.js";
import upload from "../middleware/upload.js";

const router = express.Router();

router.post("/", protect, upload.single("media"), createPost);
router.get("/", getPosts);
router.get("/:id", getSinglePost);
router.put("/:id", protect, updatePost);
router.delete("/:id", protect, deletePost);

export default router;