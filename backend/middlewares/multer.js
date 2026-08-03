import multer from "multer";

const imagemulter = function(maxsize, allowtypes) {
    const storage=multer.memoryStorage();
    const limit={
        fileSize:maxsize*1024*1024
    }
    const filefilter=(req,file,cb)=>{
        if(allowtypes.includes(file.mimetype)){
            cb(null,true)
        }else{
            cb(new Error('Only images are allowed'),false)
        }
    }
    return multer({storage,limit,fileFilter:filefilter})
}

export {imagemulter}