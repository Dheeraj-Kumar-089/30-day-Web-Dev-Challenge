require("dotenv").config();
const app = require("./src/app.js");
const connectToDb = require("./src/config/database.js");

connectToDb();



app.listen(8000,()=>{
    console.log("server is running on port 8000");
})