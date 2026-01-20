import { Router } from "express";

export const logoutRoute = Router();

logoutRoute.post("/api/logout", (req, res)=>{
        
    req.logout((err)=>{
        if(err) return next(err)
        
        req.session.destroy(()=>{
            res.clearCookie("connect.sid")
            res.send({status : "successfuly logout"})
        })
    })
})