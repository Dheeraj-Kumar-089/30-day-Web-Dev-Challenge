
const mongoose = require("mongoose")

const userSchema = new mongoose.Schema({
    username:{
        type:String,
        unique: [true,"User name already exists"],
        required:[true,"User name is required"]
    },
    email:{
        type:String,
        unique:[true,"Email already exist"],
        required:[true,"Email is required"]
    },
    password:{
        type:String,
        required: [ true,"password is required"],
        select:false             // for not allowing the password to read in frontend
    },
    bio:String,
    profileImage:{
        type:String,
        default:"https://images.unsplash.com/photo-1781806932543-0f6bef95741f?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"

    }
}
)


const userModel = mongoose.model("users",userSchema);

module.exports = userModel;