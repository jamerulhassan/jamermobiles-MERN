import mongoose from "mongoose";

export const databaseConnection = async() =>{
    try{
        await mongoose.connect('mongodb://localhost/jamermobiles') 
    }catch(err){
        console.log(err)
    }
}

