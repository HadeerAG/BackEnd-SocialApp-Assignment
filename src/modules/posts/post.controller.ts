import { Router } from "express";
import multerCloud from "../../common/middleware/multer.cloud";
import PS from "./post.service";

const postRouter = Router()

postRouter.post("/upload",multerCloud({}).single("attachment"),PS.upload);
postRouter.post("/uploadMany",multerCloud({}).array("attachments"),PS.uploadManyFiles);

export default postRouter