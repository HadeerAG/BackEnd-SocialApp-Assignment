import { PORT } from "./config/config.service";
import express, { type NextFunction, type Request, type Response } from "express"
import cors from "cors"
import rateLimit from "express-rate-limit";
import helmet from "helmet";
import { AppError, globalErrorHandeling } from './common/utilities/globalErrorHandeling';
import authRouter from "./modules/auth/auth.controller";
import connectionDB from "./DB/connectionDB";
import {redisConnection} from "./common/service/redis.service.js";
import userRouter from "./modules/users/user.controller";






const app = express();
const port = PORT;
const limiter = rateLimit({
  windowMs: 60*1000,
  limit: 20,
  standardHeaders: true,
  legacyHeaders:false,
  message:{
    success: false,
    message: "Too many requests, please try again later"
  }
})

const bootstrap = async ()=>{

  app.set("case sensitive routing", true)
  app.set("strict routing", true)

  app.use(cors(), helmet(), limiter)


app.use(express.json());

await connectionDB()
await redisConnection.connectionRedis()

app.use("/auth", authRouter)
app.use("/user", userRouter)

app.get("/",(req:Request,res:Response)=> res.status(200).json("Welcome to my Saraha app .. 🤗"));



app.use("{/*demo}",(req:Request,res:Response,next:NextFunction)=>{
  throw new AppError(`Url:${req.originalUrl} with method ${req.method} not found`, 404)
  // return res.status(404).json({message:`Url:${req.originalUrl} with method ${req.method} not found`})

})



app.use(globalErrorHandeling)



app.listen(port, ()=> console.log(`Example app is listening on port ${port} `));
};


export default bootstrap