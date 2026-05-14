import express from 'express';
const router = express.Router();

// Posts array
let posts = [
    { id: 1, title: 'First Post', content: 'This is the first post.' },
    { id: 2, title: 'Second Post', content: 'This is the second post.' },
    { id: 3, title: 'Third Post', content: 'This is the third post.' },
    { id: 4, title: 'Fourth Post', content: 'This is the fourth post.' },
    { id: 5, title: 'Fifth Post', content: 'This is the fifth post.' },
    { id: 6, title: 'Sixth Post', content: 'This is the sixth post.' }
];

// GET posts
router.get('/', (req, res, next) => {
    const limit = parseInt(req.query.limit);

    if (!isNaN(limit) && (limit > 0)) {
        return res.status(200).json(posts.slice(0, limit));
    } 

    res.status(200).json(posts);
    
});

// GET post with specific ID
router.get('/:id', (req, res, next) => {
    const id = parseInt(req.params.id);
    const post = posts.find(p => p.id === id);

    if (!post) {
        const error = new Error(`A post with the id of ${id} was not found`);
        error.status = 404;
        return next(error);
    }

    res.status(200).json(post);
});

// POST add new post
router.post('/', (req, res, next) => {

    const { title, content } = req.body;

    if (!title || !content) {
        const field = !title ? 'title' : 'content';
        const error = new Error(`Please include a ${field} attribute`);
        error.status = 400;
        return next(error);
    }

    const newPost = {
        id: posts.length + 1,
        title: req.body.title,
        content: req.body.content
    };

    posts.push(newPost);
    res.status(201).json(newPost);
});

// PUT update post
router.put('/:id', (req, res, next) => {
    const id = parseInt(req.params.id);
    const post = posts.find(p => p.id === id);

    if (!post) {

        const error = new Error(`Post with id ${id} not found`);
        error.status = 404;
        return next(error);

    }

    post.title = req.body.title;
    post.content = req.body.content;

    res.status(201).json(posts);
})

// DELETE post
router.delete('/:id', (req, res, next) => {
    const id = parseInt(req.params.id);
    const post = posts.find(p => p.id === id);

    if (!post) {

        const error = new Error(`Post with id ${id} not found`);
        error.status = 404;
        return next(error);

    }

    posts = posts.filter((post) => post.id !== id);

    res.status(200).json(posts);

});

export default router;