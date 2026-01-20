import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";
import { User } from "../model/schemas/userModelSchema.js";
import { verifyPassword } from "../utils/passwordHash.js";


passport.serializeUser((user, done)=>{    
   
    
    done(null, user._id)
})

passport.deserializeUser(async (id, done)=>{   
      console.log("in deserializer");
      
      
    try{
        const user = await User.findById(id);
        done(null, user)
    }catch(err){
        done(err, false)
    }
})


passport.use(new LocalStrategy(
    {usernameField : "user_name", passwordField: "password"},
    async (user_name, password, done)=>{
        
        
        try{
            const user = await User.findOne({user_name : user_name})
            if(!user){
                return done(null, false, "userNotFound")
            }
            if(!verifyPassword(password, user.password)){
                return done(null, false, "password Incorrect")
            }
            done(null, user, "successfuly login")
        }catch(err){
            console.log(err);
            done(err, false)
        }
        
    }
))