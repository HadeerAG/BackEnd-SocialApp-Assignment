import { NextFunction, Request, Response } from "express";
import { CloudinaryService } from "../../common/service/vercel.service";
import postModel from "./post.model";
import { AppError } from "../../common/utilities/globalErrorHandeling";

class PostService{
    private readonly postModule = postModel
    private readonly cloudinaryService = CloudinaryService
    constructor(){}

    upload = async(req:Request, res:Response,next:NextFunction)=>{

        if (!req.file) {
            throw new AppError("No file uploaded",400)
        }

        const key = await this.cloudinaryService.uploadFile(req.file,{folder:"users"})


        res.status(201).json({message:"success", url:key.secure_url,
            public_id:key.public_id
        })

    }

    uploadManyFiles =async(req:Request, res:Response,next:NextFunction)=>{
        const files = req.files as Express.Multer.File[]|undefined
        if (!files?.length) {
            throw new AppError("No files uploaded",400)
        }

        const key = await this.cloudinaryService.uploadManyFiles(files,{folder:"posts"})


        res.status(201).json({message:"success", 
            files: key.map((file)=>({
                url:file.secure_url,
                public_id:file.public_id
            }))
        })

    }


}

export default new PostService