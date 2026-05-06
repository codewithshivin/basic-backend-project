const mongoose = require("mongoose")

async function connectDB(){

    await mongoose.connect(procesess.env.MONGO_URI)

    console.log("Connected to DataBase")
}