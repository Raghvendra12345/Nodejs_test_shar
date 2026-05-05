


const Comment = require("../models/commentModel");

// Add comment
exports.addComment = async (req, res) => {
    try {
        const { text, postId } = req.body;

        const comment = await Comment.create({ text, postId });

        res.status(201).json(comment);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};