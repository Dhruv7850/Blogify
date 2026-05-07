const path = require("path")
const express = require('express')
const mongoose = require('mongoose')
const userRoute = require("./routes/userRoute")
const blogRoute = require("./routes/blogRouter")
const serverConfig = require('./config/serverConfig')
const Blog = require('./model/blogModel')
const { connectToMongoDB } = require("./config/dbConfig");
const { checkForAuthenticationCookie } = require("./middleware/auth")
const cookieParser = require('cookie-parser')
const app = express()

app.use(express.json())
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser())
app.use(checkForAuthenticationCookie("token"));
app.use(express.static(path.join(__dirname, "public")))


app.set("view engine", "ejs");
app.set("views", path.join(__dirname, 'views'))

app.get("/", async (req, res) => {
  try {
    // 1. Fetch the blogs from the database
    const allBlogs = await Blog.find({});
    
    // 2. Render the page and pass BOTH user and blogs
    res.render("home", {
      user: req.user,
      blogs: allBlogs
    });
  } catch (error) {
    console.error("Error fetching blogs:", error);
    res.status(500).send("Error loading the homepage");
  }
});

app.use('/user', userRoute);
app.use('/blog', blogRoute)

async function start() {
  try {
    await connectToMongoDB(serverConfig.MONGODB_URL);
    console.log("MongoDB connected");
    app.listen(serverConfig.PORT, () => {
      console.log(`Server started at port ${serverConfig.PORT}`);
    });
  } catch (err) {
    console.error("MongoDB connection failed:", err);
    process.exit(1);
  }
}

start();
