import {v2 as cloudinary, UploadApiOptions, UploadApiResponse } from "cloudinary"
import {Readable} from "stream"
import { CLOUD_NAME, CLOUDINARY_API_KEY } from "../../config/config.service.js"
import { CLOUDINARY_API_SECRET } from './../../config/config.service';
cloudinary.config({
    cloud_name: CLOUD_NAME,
    api_key: CLOUDINARY_API_KEY,
    api_secret: CLOUDINARY_API_SECRET,
    secure: true
});

export type ResourceType = "image" | "video" | "raw"

export class CloudinaryService {

static uploadFile  (file:Express.Multer.File, options:UploadApiOptions={}): Promise<UploadApiResponse>{
const opts:UploadApiOptions ={
    folder:"social_media_app",
    resource_type:"auto",
    ... options
};

if (!file.buffer && file.path) {
    return cloudinary.uploader.upload(file.path,opts);
}

return new Promise((resolve,reject)=>{
    const stream = cloudinary.uploader.upload_stream(opts,
        (err,res)=> err|| !res? reject(err):resolve(res)
        );
        Readable.from(file.buffer).pipe(stream);

})
}

static uploadManyFiles(
    files:Express.Multer.File[],
    options: UploadApiOptions={},
):Promise<UploadApiResponse[]>{
    return Promise.all(files.map((f)=> this.uploadFile(f,options)));
}

static getResource(
    publicId: string,
    resourceType: ResourceType = "image"
){
    return cloudinary.api.resource(publicId, {resource_type:resourceType})
}

static getUrl(publicId:string, options: Record<string,any>={}):string{
    return cloudinary.url(publicId, {secure:true, ...options});
}

}