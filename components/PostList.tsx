"use client";

import { useState } from "react";
import PostItem from "./PostItem";

interface Post {
    id: number;
    title: string;
    body: string;
    userId?: number;
}

interface PostListProps {
    posts: Post[];
    onUpdate: (id: number, data: { title: string; body: string }) => void;
    onDelete: (id: number) => void;
}

export default function PostList({ posts, onUpdate, onDelete }: PostListProps) {
    const [editingId, setEditingId] = useState<number | null>(null);

    if (!posts || posts.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-12 text-center">
                <div className="rounded-full bg-gray-100 p-4 mb-4">
                    <svg
                        className="h-8 w-8 text-gray-400"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                        />
                    </svg>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-1">
                    No posts yet
                </h3>
                <p className="text-gray-500">
                    Create your first post using the form above
                </p>
            </div>
        );
    }

    return (
        <div className="divide-y divide-gray-100">
            {posts.map((post) => (
                <PostItem
                    key={post.id}
                    post={post}
                    onUpdate={onUpdate}
                    onDelete={onDelete}
                    isEditing={editingId === post.id}
                    onEditToggle={() => setEditingId(editingId === post.id ? null : post.id)}
                />
            ))}
        </div>
    );
}