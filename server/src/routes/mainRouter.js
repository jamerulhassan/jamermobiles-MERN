import { Router } from 'express'
import  mainRouteForLoginSignin  from './LoginSignRoute/mainRouteForLoginSignin.js';
import {orderRoute} from './orderRouter/orderRoute.js'
import { mobileRoute, mobilesRoute } from './mobileRouter/mobileRoute.js';
export const  mainRouter = Router();
mainRouter.use((req, res, next)=>{
    if(req.path.includes("brands")){
        return mobilesRoute(req, res)
    }
    if(req.path.includes("mobile")){
        return mobileRoute(req, res)
    }
    next();
})
mainRouter.use(mainRouteForLoginSignin)
mainRouter.use(orderRoute)

