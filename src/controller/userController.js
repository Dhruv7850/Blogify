const User = require('../model/userModel')

const renderSignin = (req, res) =>{
    return res.render("signin");
}


async function handleSignup (req, res){
    const {firstName, lastName, email, password} = req.body;
    await User.create({
        firstName,
        lastName,
        email,
        password
    })
    return res.redirect("/");
}

const renderSignup = (req, res) =>{
    return res.render("signup");
}

async function handleSignin(req, res){
    const {email, password} = req.body;
    const user = await User.matchPassword(email, password);

    console.log("user", user)
    return res.redirect("/");
}

module.exports = {
    renderSignin,
    renderSignup,
    handleSignup,
    handleSignin
}