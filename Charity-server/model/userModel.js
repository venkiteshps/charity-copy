const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique:true
    },
    password: {
        type: String,
        required: true
    },
    address: {
        type: String,
        default:""
    },
    phoneNo: {
        type:Number,
        default:""
    },
    picture: {
        type: String,
        default: ""
    },
    role: {
        type: String,
        default: "user"
    }
})

//creating model
const users= mongoose.model("users",userSchema)
module.exports=users