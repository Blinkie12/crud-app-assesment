import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { fetchPosts, createPost, updatePost, deletePost } from "@/services/postsApi";
import { Post } from "@/types/post";

export function usePosts() {
    const queryClient = useQueryClient();

    // Query for fetching posts
    const postsQuery = useQuery({
        queryKey: ["posts"],
        queryFn: fetchPosts,
    });

    // Mutation for creating a post
    const createMutation = useMutation({
        mutationFn: createPost,
        onSuccess: (newPost) => {
            // Optimistically add the new post to the cache
            queryClient.setQueryData<Post[]>(["posts"], (old = []) => {
                return [newPost, ...old];
            });
        },
    });

    // Mutation for updating a post
    const updateMutation = useMutation({
        mutationFn: ({ id, title, body }: { id: number; title: string; body: string }) =>
            updatePost(id, { title, body }),
        onSuccess: (updatedPost) => {
            queryClient.setQueryData<Post[]>(["posts"], (old = []) => {
                return old.map((post) =>
                    post.id === updatedPost.id ? updatedPost : post
                );
            });
        },
    });

    // Mutation for deleting a post
    const deleteMutation = useMutation({
        mutationFn: deletePost,
        onSuccess: (_, deletedId) => {
            // Remove the deleted post from the cache
            queryClient.setQueryData<Post[]>(["posts"], (old = []) => {
                return old.filter((post) => post.id !== deletedId);
            });
        },
    });

    return {
        postsQuery,
        createMutation,
        updateMutation,
        deleteMutation,
    };
}