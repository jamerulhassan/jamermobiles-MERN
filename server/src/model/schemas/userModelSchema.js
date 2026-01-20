import mongoose from 'mongoose'

const userModelSchema = new mongoose.Schema({
    user_name:{
        type: mongoose.Schema.Types.String,
        required : true,
        unique:true
    },
    password : {
        type : mongoose.Schema.Types.String,
    },
    address : {
        type: mongoose.Schema.Types.String,
    }
})

export const User = mongoose.model("User", userModelSchema);