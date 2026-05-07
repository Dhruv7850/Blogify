const Blog = require("../model/blogModel");
const Comment = require("../model/commentModel");

async function handleAddNewBlogPage(req, res) {
  return res.render("addBlog", {
    user: req.user,
  });
}

async function handleGetBlogById(req, res) {
  const blog = await Blog.findById(req.params.id).populate("createdBy");
  const comments = await Comment.find({ blogId: req.params.id }).populate(
    "createdBy"
  );

  return res.render("blog", {
    user: req.user,
    blog,
    comments,
  });
}

async function handleCreateNewBlog(req, res) {
  const { title, body } = req.body;
  const coverImageURL = req.file ? `/uploads/${req.file.filename}` : undefined;

  const blog = await Blog.create({
    body,
    title,
    createdBy: req.user._id,
    coverImageURL,
  });
  return res.redirect(`/blog/${blog._id}`);
}

module.exports = {
  handleAddNewBlogPage,
  handleGetBlogById,
  handleCreateNewBlog,
};
