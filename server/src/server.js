import express from "express";
import path from "path";
import cors from "cors";
import { mainRouter } from "./routes/mainRouter.js";
import session from "express-session";
import passport from "passport";
import mongoose from "mongoose";
import "./config/passport.js";
import cookieParser from "cookie-parser";
const app = express();
app.use(cors({
  origin: "https://jamermobiles-frontend.onrender.com",
  credentials: true
}));
app.use(express.json())
app.use(express.urlencoded({ extended: true }));

/* https://jamermobiles-backend.onrender.com */
//database connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error("MongoDB connection error:", err));


app.use(session({
  name: "connect.sid",
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: {
    maxAge: 1000 * 60 * 60,
    httpOnly: true,
    secure: true,
    sameSite: "none"       
  }
}));


app.use(passport.initialize());
app.use(passport.session());


// const __dirname = path.resolve();
// app.use(express.static(path.join(__dirname, "../client/build")));
// app.get("/", (req, res) => {
//   res.sendFile(
//     path.join(__dirname, "../client/build/index.html")
//   );
// });
/* 
s%3ATryZqCHM0xCR8FcR3WGnAeB4M1FPKPLV.j3mO5rIwXcuWsf9sjXHOs2n7SINsbgyMb%2BQ4zFDp8MU */

app.post("/api/me", (req, res)=>{
  console.log(req.user);
  
  if(req.user){
    return res.send(true)
  }
  res.send(false)
})
app.use(mainRouter)


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
