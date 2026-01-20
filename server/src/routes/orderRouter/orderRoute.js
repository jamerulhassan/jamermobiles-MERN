import { Router } from "express";
import { checkSchema, matchedData, validationResult } from "express-validator";
import { Order } from "../../model/schemas/orderModelSchema.js";
import { orderSchemaForValidation } from "../../model/schemas/orderSchemaForValidation.js";


export const orderRoute = Router()

orderRoute.post("/api/order", checkSchema(orderSchemaForValidation), async (req, res)=>{
    const results = validationResult(req)    
    if(!results.isEmpty()){
        res.json({
            error : results.array()
        })
    }

    const datas = matchedData(req)
    datas.user_id = req.user._id
    try{
        const newData = new Order(datas)
        const savedData = await newData.save()
        res.json({
            status : "success",
        })
    }catch(err){
        console.error(err);
        res.send({ error: "Internal Server Error" });
    }
})