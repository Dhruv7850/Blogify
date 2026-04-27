const {Schema, model} = require('mongoose')
const {randomBytes, createHmac} = require('crypto');
const { createTokenForUser } = require('../services/authentication');
const userSchema = new Schema({
    firstName: {
        type: String,
        require: true
    },
    lastName:{
        type: String,
        require: true
    },
    email:{
        type: String,
        require: true,
        unique: true
    },
    salt:{
        type: String,
        require: true
    },
    password :{
        type: String,
        require: true
    },
    role:{
        type: String,
        enum :["USER", "ADMIN"],
        default:"USER"
    },
},{timestamps : true})

userSchema.pre("save", function (next) {
    //pointing towards the current user
    const user = this;
    if(!user.isModified("password"))return

    const salt = randomBytes(16).toString();
    const hashedPassword =  createHmac('sha256',salt).update(user.password).digest("hex");

    this.salt = salt;
    this.password = hashedPassword;
})

userSchema.static("matchPasswordAndGenrateToken", async function(email,password){
    //finding the user from email id
    const user = await this.findOne({email})
    if(!user) throw new error(`${user} not found`);

    //creating the same salt as before
    const salt = user.salt;
    const hashedPassword = user.password

    const userProvidedHash = createHmac("sha256", salt).update(password).digest("hex");

    //checking wheather previously hashed password is matching or not
    if(hashedPassword!== userProvidedHash)throw new error("password does not match");

    const token = createTokenForUser(user);
    return token;
})

const User = model('user', userSchema)

module.exports= User

