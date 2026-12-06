import axios from "axios";
import type { User } from "../account/AccountContext";

const axiosWithCredentials = axios.create({ withCredentials: true });
const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
const USERS_API = `${HTTP_SERVER}/api/users`;

// Chefs this user follows.
export const findFollowing = async (userId: string) => {
  const response = await axiosWithCredentials.get(`${USERS_API}/${userId}/following`);
  return response.data as User[];
};
// People following this chef.
export const findFollowers = async (userId: string) => {
  const response = await axiosWithCredentials.get(`${USERS_API}/${userId}/followers`);
  return response.data as User[];
};
export const followChef = async (chefId: string) => {
  const response = await axiosWithCredentials.post(`${USERS_API}/current/following/${chefId}`);
  return response.data;
};
export const unfollowChef = async (chefId: string) => {
  const response = await axiosWithCredentials.delete(`${USERS_API}/current/following/${chefId}`);
  return response.data;
};
