import { Router } from "express";

import passport from "passport";
export const loginRouter = Router();

loginRouter.post("/api/login",(req, res, next)=>{
    passport.authenticate("local", (err, user, info)=>{
        if(err){
            return next(err)
        }
        if(!user){
           return  res.send({status : info})
        }
        req.login(user, (err)=>{
            if(err){
                return next(err)
            }
            res.send({status : info})
        })
    })(req, res, next)
})