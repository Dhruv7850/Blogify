const {Router}= require('express');
const userController = require('../controller/userController')
const router = Router()

router.get("/signin",userController.renderSignin)

router.get("/signup", userController.renderSignup)

router.post("/signup",userController.handleSignup)

router.post("/signin",userController.handleSignin)

router.get('/logout', userController.handleLogout)

module.exports = router;