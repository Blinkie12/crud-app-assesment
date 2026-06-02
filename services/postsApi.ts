import axios from "axios";
import { Post } from "@/types/post";

const API_URL = "https://jsonplaceholder.typicode.com/posts";

export const fetchPosts = async (): Promise<Post[]> => {
    const { data } = await axios.get(API_URL);
    return data;
};

export const createPost = async (
    post: Omit<Post, "id">
): Promise<Post> => {
    const { data } = await axios.post(API_URL, post);
    return data;
};

export const updatePost = async (
    id: number,
    data: { title: string; body: string }
): Promise<Post> => {
    const { data: response } = await axios.patch(
        `${API_URL}/${id}`,
        data
    );

    return response;
};

export const deletePost = async (
    id: number
): Promise<void> => {
    await axios.delete(`${API_URL}/${id}`);
};