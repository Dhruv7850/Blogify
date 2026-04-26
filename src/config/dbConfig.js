const mongoose = require("mongoose")

async function connectToMongoDB(blogify){
    return mongoose.connect(blogify)
}

module.exports={
    connectToMongoDB
}