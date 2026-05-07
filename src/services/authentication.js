const JWT = require('jsonwebtoken')
const {SECRET} =require('../config/serverConfig')

function createTokenForUser(user){
    const payload = {
        _id: user._id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        fullName: [user.firstName, user.lastName].filter(Boolean).join(" "),
        role: user.role
    }
    const token = JWT.sign(payload, SECRET);
    return token;
}

function validateToken(token){
    const payload = JWT.verify(token, SECRET)
    return payload;
}

module.exports = {
    createTokenForUser,
    validateToken
}
