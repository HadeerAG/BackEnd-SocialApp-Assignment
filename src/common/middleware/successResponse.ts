import { NextFunction, Request, Response } from "express";

export const SuccessResponse= (req:Request,res:Response,next:NextFunction)=>{
const{statusCode=200, message="success", data}= res.locals.response || {};
return res.status(statusCode).json({
    success: true,
    message,
    data
})
}