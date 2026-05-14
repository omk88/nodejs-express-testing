
// Posts array
let posts = [
    { id: 1, title: 'First Post', content: 'This is the first post.' },
    { id: 2, title: 'Second Post', content: 'This is the second post.' },
    { id: 3, title: 'Third Post', content: 'This is the third post.' },
    { id: 4, title: 'Fourth Post', content: 'This is the fourth post.' },
    { id: 5, title: 'Fifth Post', content: 'This is the fifth post.' },
    { id: 6, title: 'Sixth Post', content: 'This is the sixth post.' }
];

// @desc    Get all posts
// @route   GET /api/posts
export const getPosts = (req, res, next) => {
    const limit = parseInt(req.query.limit);

    if (!isNaN(limit) && (limit > 0)) {
        return res.status(200).json(posts.slice(0, limit));
    } 

    res.status(200).json(posts);
}

// @desc    Get single post
// @route   GET /api/posts/:id
export const getPost = (req, res, next) => {
    const id = parseInt(req.params.id);
    const post = posts.find(p => p.id === id);

    if (!post) {
        const error = new Error(`A post with the id of ${id} was not found`);
        error.status = 404;
        return next(error);
    }

    res.status(200).json(post);
}

// @desc    Create a new post
// @route   POST /api/posts
export const createPost = (req, res, next) => {
    // This doesn't handle the case where no body is sent at all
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
}

// @desc    Update a post
// @route   PUT /api/posts/:id
export const updatePost = (req, res, next) => {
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
}

// @desc    Delete a post
// @route   DELETE /api/posts/:id
export const deletePost = (req, res, next) => {
    const id = parseInt(req.params.id);
    const post = posts.find(p => p.id === id);

    if (!post) {

        const error = new Error(`Post with id ${id} not found`);
        error.status = 404;
        return next(error);

    }

    posts = posts.filter((post) => post.id !== id);

    res.status(200).json(posts);
}