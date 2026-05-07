const { Router } = require("express");
const multer = require("multer");
const path = require("path");
const fs = require("fs");

// Import Controllers
const { 
  handleAddNewBlogPage, 
  handleGetBlogById, 
  handleCreateNewBlog 
} = require("../controller/blogController");

const { handleAddComment } = require("../controller/commentController");

const router = Router();
const uploadDir = path.join(__dirname, "../public/uploads");

fs.mkdirSync(uploadDir, { recursive: true });

// Multer Storage Configuration
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadDir);
  },
  filename: function (req, file, cb) {
    const fileName = `${Date.now()}-${file.originalname}`;
    cb(null, fileName);
  },
});

const upload = multer({ storage: storage });

// Blog Routes
router.get("/add-new", handleAddNewBlogPage);
router.get("/:id", handleGetBlogById);
router.post("/", upload.single("coverImage"), handleCreateNewBlog);

// Comment Routes
router.post("/comment/:blogId", handleAddComment);

module.exports = router;
