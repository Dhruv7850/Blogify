const path = require("path")
const express = require('express')
const mongoose = require('mongoose')
const userRoute = require("./routes/userRoute")
const serverConfig = require('./config/serverConfig')
const { connectToMongoDB } = require("./config/dbConfig");
const { checkForAuthenticationCookie } = require("./middleware/auth")
const cookieParser = require('cookie-parser')
const app = express()

app.use(express.json())
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser())
app.use(checkForAuthenticationCookie("token"));


app.set("view engine", "ejs");
app.set("views", path.join(__dirname, 'views'))

app.get("/", (req,res)=>{
    res.render("home",{
        user: req.user
    });
})

app.use('/user', userRoute);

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