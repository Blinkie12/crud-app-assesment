"use client";

import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Pencil, Trash2, Calendar, Loader2, Save, X } from "lucide-react";

interface Post {
    id: number;
    title: string;
    body: string;
    userId?: number;
}

interface PostItemProps {
    post: Post;
    onUpdate: (id: number, data: { title: string; body: string }) => void;
    onDelete: (id: number) => void;
    isEditing: boolean;
    onEditToggle: () => void;
}

export default function PostItem({
    post,
    onUpdate,
    onDelete,
    isEditing,
    onEditToggle
}: PostItemProps) {
    const [isDeleting, setIsDeleting] = useState(false);
    const [isUpdating, setIsUpdating] = useState(false);
    const [editedTitle, setEditedTitle] = useState(post?.title || "");
    const [editedBody, setEditedBody] = useState(post?.body || "");

    if (!post) return null;

    const handleDelete = async () => {
        if (confirm("Are you sure you want to delete this post?")) {
            setIsDeleting(true);
            await onDelete(post.id);
            setIsDeleting(false);
        }
    };

    const handleUpdate = async () => {
        if (!editedTitle.trim() || !editedBody.trim()) {
            alert("Title and content are required");
            return;
        }

        setIsUpdating(true);
        await onUpdate(post.id, { title: editedTitle, body: editedBody });
        setIsUpdating(false);
        onEditToggle();
    };

    const handleCancel = () => {
        setEditedTitle(post.title);
        setEditedBody(post.body);
        onEditToggle();
    };

    useEffect(() => {
        if (isEditing) {
            setEditedTitle(post.title);
            setEditedBody(post.body);
        }
    }, [isEditing, post.title, post.body]);

    if (isEditing) {
        return (
            <Card className="border-2 border-blue-200 shadow-md transition-all">
                <CardContent className="p-6">
                    <div className="space-y-4">
                        <div>
                            <label className="mb-2 block text-sm font-semibold text-gray-700">
                                Title
                            </label>
                            <Input
                                value={editedTitle}
                                onChange={(e) => setEditedTitle(e.target.value)}
                                placeholder="Post title"
                                disabled={isUpdating}
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-semibold text-gray-700">
                                Content
                            </label>
                            <Textarea
                                value={editedBody}
                                onChange={(e) => setEditedBody(e.target.value)}
                                rows={4}
                                placeholder="Post content"
                                disabled={isUpdating}
                            />
                        </div>

                        <div className="flex gap-3">
                            <Button
                                onClick={handleCancel}
                                variant="outline"
                                className="flex-1 gap-2"
                                disabled={isUpdating}
                            >
                                <X className="h-4 w-4" />
                                Cancel
                            </Button>

                            <Button
                                onClick={handleUpdate}
                                disabled={isUpdating || !editedTitle.trim() || !editedBody.trim()}
                                className="flex-1 gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white"
                            >
                                {isUpdating ? (
                                    <>
                                        <Loader2 className="h-4 w-4 animate-spin" />
                                        Saving...
                                    </>
                                ) : (
                                    <>
                                        <Save className="h-4 w-4" />
                                        Save Changes
                                    </>
                                )}
                            </Button>
                        </div>
                    </div>
                </CardContent>
            </Card>
        );
    }

    return (
        <Card className="group transition-all duration-300 hover:shadow-lg">
            <CardContent className="p-6">
                <div className="mb-3 flex items-start justify-between gap-4">
                    <div className="flex-1">
                        <div className="mb-2 flex items-center gap-2">
                            <Badge variant="secondary" className="bg-blue-50 text-blue-700">
                                Post #{post.id}
                            </Badge>
                            <div className="flex items-center gap-1 text-xs text-gray-400">
                                <Calendar className="h-3 w-3" />
                                <span>ID: {post.id}</span>
                            </div>
                        </div>
                        <h3 className="mb-2 text-xl font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                            {post.title}
                        </h3>
                        <p className="text-gray-600 leading-relaxed line-clamp-3">
                            {post.body}
                        </p>
                    </div>
                </div>

                <div className="mt-4 flex gap-2">
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={onEditToggle}
                        className="flex-1 gap-2 text-gray-600 hover:bg-blue-50 hover:text-blue-600"
                    >
                        <Pencil className="h-4 w-4" />
                        Edit
                    </Button>

                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={handleDelete}
                        disabled={isDeleting}
                        className="flex-1 gap-2 text-gray-600 hover:bg-red-50 hover:text-red-600"
                    >
                        {isDeleting ? (
                            <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                            <Trash2 className="h-4 w-4" />
                        )}
                        {isDeleting ? "Deleting..." : "Delete"}
                    </Button>
                </div>
            </CardContent>
        </Card>
    );
}