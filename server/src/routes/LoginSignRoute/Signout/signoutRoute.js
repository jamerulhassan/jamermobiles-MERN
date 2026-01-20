import { Router } from "express";
import { User } from '../../../model/schemas/userModelSchema.js';

export const signoutRoute = Router();

signoutRoute.post("/api/signout", async (req, res, next)=>{
    try{
        const deletedUser = await User.deleteOne({_id : req.user._id})

        req.logout((err)=>{
        if(err) return next(err)
        
        req.session.destroy(()=>{
            res.clearCookie("connect.sid")
            if(deletedUser){
                return res.send({status : "successfuly signout"})
            }
        })
    })
    }catch(err){
        return next(err)
    }
})