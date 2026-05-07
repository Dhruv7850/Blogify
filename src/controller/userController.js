const User = require('../model/userModel')

const renderSignin = (req, res) =>{
    return res.render("signin");
}


async function handleSignup (req, res){
    const {firstName, lastName, firstname, lastname, email, password} = req.body;
    await User.create({
        firstName: firstName || firstname,
        lastName: lastName || lastname,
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
    try{
        const token = await User.matchPasswordAndGenrateToken(email, password);
        return res.cookie("token",token).redirect("/");
    }
    catch(error){
        return res.render("signin",{
            error: "Incorrect Email or Password"
        })
    }
    
}

async function handleLogout(req,res) {
    res.clearCookie("token").redirect("/")
}

module.exports = {
    renderSignin,
    renderSignup,
    handleSignup,
    handleSignin,
    handleLogout
}
