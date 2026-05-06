require("dotenv").config();
const app = require("./src/app");
const connectDB = ("./src/db/db");

connectDB()

app.listen(3000, () =>{
    console.log("Sever is running at 3000")
})