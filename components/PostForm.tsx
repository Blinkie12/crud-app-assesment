"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
    Loader2,
    Send,
    Sparkles,
    FileText,
    AlertCircle,
    Save,
} from "lucide-react";

interface Props {
    onSubmit: (data: {
        id: number;
        title: string;
        body: string;
    }) => Promise<void> | void;

    initialData?: {
        id: number;
        title: string;
        body: string;
    };

    isLoading?: boolean;
}

export default function PostForm({
    onSubmit,
    initialData,
    isLoading = false,
}: Props) {
    const [title, setTitle] = useState(initialData?.title ?? "");
    const [body, setBody] = useState(initialData?.body ?? "");
    const [error, setError] = useState("");

    const isEditMode = !!initialData;

    const handleSubmit = async (
        e: React.FormEvent
    ) => {
        e.preventDefault();

        if (!title.trim()) {
            setError("Title is required");
            return;
        }

        if (!body.trim()) {
            setError("Content is required");
            return;
        }

        setError("");

        await onSubmit({
            id: initialData?.id ?? Date.now(),
            title,
            body,
        });

        if (!isEditMode) {
            setTitle("");
            setBody("");
        }
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="space-y-5"
        >
            <div className="space-y-2">
                <Label
                    htmlFor="title"
                    className="flex items-center gap-2"
                >
                    <FileText className="h-4 w-4 text-blue-500" />
                    Post Title
                </Label>

                <Input
                    id="title"
                    value={title}
                    onChange={(e) =>
                        setTitle(e.target.value)
                    }
                    placeholder="Enter title..."
                    disabled={isLoading}
                />
            </div>

            <div className="space-y-2">
                <Label
                    htmlFor="body"
                    className="flex items-center gap-2"
                >
                   
                    Content
                </Label>

                <Textarea
                    id="body"
                    rows={5}
                    value={body}
                    onChange={(e) =>
                        setBody(e.target.value)
                    }
                    placeholder="Write content..."
                    disabled={isLoading}
                />
            </div>

            {error && (
                <div className="flex items-center gap-2 text-sm text-red-500">
                    <AlertCircle className="h-4 w-4" />
                    {error}
                </div>
            )}

            <Button
                type="submit"
                disabled={isLoading}
                className="w-full"
            >
                {isLoading ? (
                    <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        {isEditMode
                            ? "Updating..."
                            : "Creating..."}
                    </>
                ) : (
                    <>
                        {isEditMode ? (
                            <>
                                <Save className="mr-2 h-4 w-4" />
                                Update Post
                            </>
                        ) : (
                            <>
                                <Send className="mr-2 h-4 w-4" />
                                Publish Post
                            </>
                        )}
                    </>
                )}
            </Button>
        </form>
    );
}