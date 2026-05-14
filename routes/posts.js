import express from 'express';
import { createPost, deletePost, getPost, getPosts, updatePost } from '../controllers/postController.js'
const router = express.Router();

// GET posts
router.get('/', getPosts);

// GET post with specific ID
router.get('/:id', getPost);

// POST add new post
router.post('/', createPost);

// PUT update post
router.put('/:id', updatePost)

// DELETE post
router.delete('/:id', deletePost);

export default router;