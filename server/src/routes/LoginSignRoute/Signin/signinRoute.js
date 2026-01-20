import { Router } from "express";
import { User } from '../../../model/schemas/userModelSchema.js';
import { checkSchema,validationResult,matchedData } from "express-validator";
import { userSchemaForValidation } from "../../../model/schemas/userSchemaForValidation.js";
import { generateHash } from "../../../utils/passwordHash.js";

export const signinRouter = Router();

signinRouter.post("/api/signin",checkSchema(userSchemaForValidation),async (req, res)=>{
    const result = validationResult(req);
    
    if(!result.isEmpty()){
        return res.send({error : result.array()});
    }
    try{
        const newUser = new User(matchedData(req))
        newUser.password = generateHash(newUser.password)
        const savedUser = await newUser.save();
        req.login(savedUser, (err)=>{
            if(err){
                return next(err)
            }
            res.send({status : "success"})
        })
    }catch(err){
        
        if(err.code === 11000) {
            
            const field = Object.keys(err.keyValue)[0]
            
            return res.send({
                status : `${field} is already taken`
            })
            
        }
        console.error(err);
        res.send({ error: "Internal Server Error" });
        
    }
})
