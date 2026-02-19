import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
  cloud_name: process.env.CLOUD_NAME,       // your cloudinary cloud name
  api_key: process.env.CLOUD_API_KEY,       // your cloudinary API key
  api_secret: process.env.CLOUD_API_SECRET, // your cloudinary API secret
});

export default cloudinary;
