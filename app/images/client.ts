import axios from "axios";

const axiosWithCredentials = axios.create({ withCredentials: true });
const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
const IMAGES_API = `${HTTP_SERVER}/api/images`;

export const IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"];
export const MAX_IMAGE_BYTES = 2 * 1024 * 1024;

// Uploads a photo (chefs only) and returns the URL to save as the recipe's thumbnail.
export const uploadImage = async (file: File) => {
  const response = await axiosWithCredentials.post(IMAGES_API, file, {
    headers: { "Content-Type": file.type },
  });
  const { _id } = response.data as { _id: string };
  return `${IMAGES_API}/${_id}`;
};
