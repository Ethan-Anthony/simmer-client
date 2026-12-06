import axios from "axios";
import type { User } from "./AccountContext";
import type { Recipe, Review } from "../recipes/types";

const axiosWithCredentials = axios.create({ withCredentials: true });
const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
const USERS_API = `${HTTP_SERVER}/api/users`;

export type Credentials = { username: string; password: string };
export type NewUser = Credentials & Partial<User>;

export const register = async (user: NewUser) => {
  const response = await axiosWithCredentials.post(`${USERS_API}/register`, user);
  return response.data as User;
};
export const signin = async (credentials: Credentials) => {
  const response = await axiosWithCredentials.post(`${USERS_API}/signin`, credentials);
  return response.data as User;
};
export const signout = async () => {
  const response = await axiosWithCredentials.post(`${USERS_API}/signout`);
  return response.data;
};
export const profile = async () => {
  const response = await axiosWithCredentials.get(`${USERS_API}/profile`);
  return response.data as User;
};
export const findUserById = async (userId: string) => {
  const response = await axiosWithCredentials.get(`${USERS_API}/${userId}`);
  return response.data as User;
};
export const findUsersByRole = async (role: User["role"]) => {
  const response = await axiosWithCredentials.get(`${USERS_API}?role=${role}`);
  return response.data as User[];
};
export const updateUser = async (user: Partial<User> & { _id: string; password?: string }) => {
  const response = await axiosWithCredentials.put(`${USERS_API}/${user._id}`, user);
  return response.data as User;
};

// Recent recipes and reviews from the chefs the signed-in user follows.
export const findFeed = async (limit = 10) => {
  const response = await axiosWithCredentials.get(`${USERS_API}/current/feed?limit=${limit}`);
  return response.data as { recipes: Recipe[]; reviews: Review[] };
};

// Pulls the server's { message } out of an axios error for display in forms.
export const errorMessage = (error: unknown, fallback = "Something went wrong") =>
  (axios.isAxiosError(error) && error.response?.data?.message) || fallback;
