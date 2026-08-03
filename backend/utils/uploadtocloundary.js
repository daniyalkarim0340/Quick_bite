import streamifier from "streamifier";
import { cloudinary } from "../config/cloundary.config.js";

const uploadtocloudinary = async ({
    resource_type = "auto",
    buffer,
    folder = "products",
    public_id,
}) => {
    return new Promise((resolve, reject) => {
        const uploadOptions = { resource_type, folder, public_id };

        const uploadStream = cloudinary.uploader.upload_stream(
            uploadOptions,
            (error, result) => {
                if (error) {
                    console.error("Cloudinary upload failed:", error.message);
                    reject(new Error(`Upload failed: ${error.message}`));
                } else {
                    console.log("Cloudinary upload successful:", result.secure_url);
                    resolve(result);
                }
            }
        );

        streamifier.createReadStream(buffer).pipe(uploadStream);
    });
};

const deleteFromCloudinary = async (public_id) => {
    try {
        const result = await cloudinary.uploader.destroy(public_id);
        console.log("Cloudinary delete successful:", public_id, result);
        return result;
    } catch (error) {
        console.error("Cloudinary delete failed:", error.message);
        throw new Error(`Delete failed: ${error.message}`);
    }
};

export { uploadtocloudinary, deleteFromCloudinary };