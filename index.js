

const Post = require("./userModel");
const Comment = require("./commentModel");


Post.hasMany(Comment, { foreignKey: "postId", onDelete: "CASCADE" });
Comment.belongsTo(Post, { foreignKey: "postId" });

module.exports = { Post, Comment };