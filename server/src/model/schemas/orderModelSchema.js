import mongoose from "mongoose";
//customer_name, phoneno, address
const orderSchema = new mongoose.Schema({
    customer_name : {
        type : mongoose.Schema.Types.String
    },
    phoneno:{
        type : mongoose.Schema.Types.String
    },
    address:{
        type : mongoose.Schema.Types.String
    },
    orderItem_id:{
        type : mongoose.Schema.Types.ObjectId
    },
    user_id : {
        type : mongoose.Schema.Types.ObjectId
    }
})

export const Order = mongoose.model("Order", orderSchema)