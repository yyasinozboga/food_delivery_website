import { v2 as cloudinary, type UploadApiResponse } from "cloudinary";
import error from "./error.js";
import config from "../config/enviroment.js";

const e = error;

cloudinary.config({
  cloud_name: config.CLOUD_NAME,
  api_key: config.CLOUD_API_KEY,
  api_secret: config.CLOUD_SECRET,
});

export const uploadImage = async (
  fileBuffer: Buffer
): Promise<UploadApiResponse> => {
  try {
    const result = await new Promise((resolve, reject) => {
      cloudinary.uploader
        .upload_stream(
          { folder: "food-delivery-website" },
          (error, uploadResult) => {
            // If error exist return error
            if (error) return reject(error);

            return resolve(uploadResult);
          }
        )
        .end(fileBuffer);
    });

    return result as UploadApiResponse;
  } catch (error) {
    throw e(404, (error as Error).message);
  }
};
