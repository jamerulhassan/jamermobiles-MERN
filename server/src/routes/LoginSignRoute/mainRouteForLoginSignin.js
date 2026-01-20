import { Router } from 'express'
import {loginRouter} from './Login/loginRoutes.js'
import { signinRouter } from './Signin/signinRoute.js';
import passport from "passport";
import { User } from '../../model/schemas/userModelSchema.js';
import { signoutRoute } from './Signout/signoutRoute.js';
import { logoutRoute } from './Logout/logoutRoute.js';
 const  mainRouteForLoginSignin = Router();


mainRouteForLoginSignin.use(loginRouter)
mainRouteForLoginSignin.use(logoutRoute)
mainRouteForLoginSignin.use(signinRouter)
mainRouteForLoginSignin.use(signoutRoute)

export default mainRouteForLoginSignin;
