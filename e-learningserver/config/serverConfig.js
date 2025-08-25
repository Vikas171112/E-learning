import dotenv from "dotenv";

dotenv.config();
export const MONGO_URI = process.env.MONGO_URI;
export const CLOUDINARY_CLIENT_API = process.env.CLOUDINARY_CLIENT_API;
export const CLOUDINARY_CLIENT_NAME = process.env.CLOUDINARY_CLIENT_NAME;
export const CLOUDINARY_CLIENT_SECRET = process.env.CLOUDINARY_CLIENT_SECRET;
export const PORT = process.env.PORT;
export const KEY_ID = process.env.KEY_ID;
export const KEY_SECRET = process.env.KEY_SECRET;
export const JWT_SECRET = process.env.JWT_SECRET;
