const {Schema, model} = require('mongoose')
const {randomBytes, createHmac} = require('crypto');
const { createTokenForUser } = require('../services/authentication');
const userSchema = new Schema({
    firstName: {
        type: String,
        required: true,
        trim: true
    },
    lastName:{
        type: String,
        required: true,
        trim: true
    },
    email:{
        type: String,
        required: true,
        unique: true
    },
    salt:{
        type: String,
        required: true
    },
    password :{
        type: String,
        required: true
    },
    role:{
        type: String,
        enum :["USER", "ADMIN"],
        default:"USER"
    },
    profileImageURL: {
        type: String,
        default: "/images/default.svg"
    },
},{timestamps : true})

userSchema.virtual("fullName").get(function () {
    return [this.firstName, this.lastName].filter(Boolean).join(" ") || this.email || "User";
});

userSchema.pre("validate", function () {
    //pointing towards the current user
    const user = this;
    if(!user.isModified("password")) return;

    const salt = randomBytes(16).toString();
    const hashedPassword =  createHmac('sha256',salt).update(user.password).digest("hex");

    this.salt = salt;
    this.password = hashedPassword;
})

userSchema.static("matchPasswordAndGenrateToken", async function(email,password){
    //finding the user from email id
    const user = await this.findOne({email})
    if(!user) throw new Error("user not found");

    //creating the same salt as before
    const salt = user.salt;
    const hashedPassword = user.password

    const userProvidedHash = createHmac("sha256", salt).update(password).digest("hex");

    //checking wheather previously hashed password is matching or not
    if(hashedPassword!== userProvidedHash)throw new Error("password does not match");

    const token = createTokenForUser(user);
    return token;
})

const User = model('user', userSchema)

module.exports= User

