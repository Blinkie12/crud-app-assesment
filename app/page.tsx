"use client";

import { useState, useMemo, useEffect, useCallback } from "react";
import PostForm from "@/components/PostForm";
import PostList from "@/components/PostList";
import SearchBar from "@/components/SearchBar";
import Pagination from "@/components/Pagination";
import { usePosts } from "@/hooks/usePosts";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  FileText,
  Plus,
  LayoutGrid,
  CheckCircle,
  Zap,
  Search,
  TrendingUp,
  AlertCircle
} from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [showSuccessAlert, setShowSuccessAlert] = useState(false);
  const [showErrorAlert, setShowErrorAlert] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const {
    postsQuery,
    createMutation,
    updateMutation,
    deleteMutation,
  } = usePosts();

  // Filter posts based on search query
  const filteredPosts = useMemo(() => {
    if (!postsQuery.data) return [];
    if (!searchQuery.trim()) return postsQuery.data;

    const query = searchQuery.toLowerCase().trim();
    return postsQuery.data.filter((post) => {
      return (
        post.title?.toLowerCase().includes(query) ||
        post.body?.toLowerCase().includes(query)
      );
    });
  }, [postsQuery.data, searchQuery]);

  // Reset to first page when search query changes
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery]);

  // Reset to first page when items per page changes
  useEffect(() => {
    setCurrentPage(1);
  }, [itemsPerPage]);

  // Calculate total pages
  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / itemsPerPage));

  // Keep currentPage valid when filtered results shrink or page size changes
  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  // Get current page posts
  const currentPosts = useMemo(() => {
    const page = Math.min(Math.max(currentPage, 1), totalPages);
    const startIndex = (page - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    return filteredPosts.slice(startIndex, endIndex);
  }, [filteredPosts, currentPage, itemsPerPage, totalPages]);

  // Handle page change
  const handlePageChange = (page: number) => {
    const nextPage = Math.min(Math.max(page, 1), totalPages);
    if (nextPage === currentPage) return;

    console.log("Changing to page:", nextPage);
    setCurrentPage(nextPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Handle items per page change
  const handleItemsPerPageChange = (value: number) => {
    console.log("Changing items per page to:", value);
    setItemsPerPage(value);
    setCurrentPage(1);
  };

  const handleSearch = useCallback((query: string) => {
    setSearchQuery(query);
    setCurrentPage(1);
  }, []);

  // Handle post creation
  const handleCreatePost = async (data: { title: string; body: string }) => {
    try {
      await createMutation.mutateAsync(data);
      setSuccessMessage("Post created successfully!");
      setShowSuccessAlert(true);
      setTimeout(() => setShowSuccessAlert(false), 3000);
      setCurrentPage(1);
    } catch (error) {
      setErrorMessage("Failed to create post. Please try again.");
      setShowErrorAlert(true);
      setTimeout(() => setShowErrorAlert(false), 3000);
    }
  };

  // Handle post update
  const handleUpdatePost = async (id: number, data: { title: string; body: string }) => {
    try {
      await updateMutation.mutateAsync({ id, ...data });
      setSuccessMessage("Post updated successfully!");
      setShowSuccessAlert(true);
      setTimeout(() => setShowSuccessAlert(false), 3000);
    } catch (error) {
      setErrorMessage("Failed to update post. Please try again.");
      setShowErrorAlert(true);
      setTimeout(() => setShowErrorAlert(false), 3000);
    }
  };

  // Handle post deletion
  const handleDeletePost = async (id: number) => {
    if (confirm("Are you sure you want to delete this post?")) {
      try {
        await deleteMutation.mutateAsync(id);
        setSuccessMessage("Post deleted successfully!");
        setShowSuccessAlert(true);
        setTimeout(() => setShowSuccessAlert(false), 3000);

        // If we deleted the last item on the current page and not on first page, go to previous page
        if (currentPosts.length === 1 && currentPage > 1) {
          setCurrentPage(currentPage - 1);
        }
      } catch (error) {
        setErrorMessage("Failed to delete post. Please try again.");
        setShowErrorAlert(true);
        setTimeout(() => setShowErrorAlert(false), 3000);
      }
    }
  };

  // Debug logs
  console.log("Current State:", {
    totalPosts: postsQuery.data?.length,
    filteredPosts: filteredPosts.length,
    currentPage,
    itemsPerPage,
    totalPages,
    currentPosts: currentPosts.length
  });

  if (postsQuery.isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-gray-50 to-white">
        <div className="text-center">
          <div className="mx-auto mb-4 h-12 w-12 animate-spin rounded-full border-4 border-gray-200 border-t-blue-600" />
          <p className="text-gray-600">Loading posts...</p>
        </div>
      </div>
    );
  }

  if (postsQuery.error) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-gray-50 to-white p-4">
        <Card className="w-full max-w-md border-0 shadow-xl">
          <CardContent className="p-8 text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-red-50">
              <AlertCircle className="h-8 w-8 text-red-500" />
            </div>
            <h3 className="mb-2 text-xl font-semibold text-gray-900">Failed to load posts</h3>
            <p className="text-gray-500">Please check your connection and try again</p>
            <button
              onClick={() => window.location.reload()}
              className="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
            >
              Retry
            </button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-50 to-white">
      <div className="container mx-auto max-w-6xl px-4 py-12">
        {/* Success Alert */}
        {showSuccessAlert && (
          <div className="fixed top-4 right-4 z-50 animate-in slide-in-from-right-5 duration-300">
            <Alert className="border-green-200 bg-green-50 shadow-lg">
              <CheckCircle className="h-4 w-4 text-green-600" />
              <AlertDescription className="text-green-800">
                {successMessage}
              </AlertDescription>
            </Alert>
          </div>
        )}

        {/* Error Alert */}
        {showErrorAlert && (
          <div className="fixed top-4 right-4 z-50 animate-in slide-in-from-right-5 duration-300">
            <Alert className="border-red-200 bg-red-50 shadow-lg">
              <AlertCircle className="h-4 w-4 text-red-600" />
              <AlertDescription className="text-red-800">
                {errorMessage}
              </AlertDescription>
            </Alert>
          </div>
        )}

        {/* Header */}
        <div className="mb-12 text-center">
          <Badge className="mb-4 border-0 bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-2 text-white shadow-md">
            React + Next.js CRUD Challenge
          </Badge>

          <h1 className="mb-4 text-5xl font-bold tracking-tight text-gray-900 md:text-6xl">
            Posts Management
          </h1>

          <p className="mx-auto max-w-2xl text-lg text-gray-600">
            Create, update, and manage your posts with pagination support
          </p>
        </div>

        {/* Stats */}
        <div className="mb-8 grid gap-6 md:grid-cols-4">
          <Card className="group border-0 bg-white shadow-md transition-all hover:shadow-xl">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-500">Total Posts</p>
                  <p className="text-3xl font-bold text-gray-900">
                    {postsQuery.data?.length || 0}
                  </p>
                </div>
                <div className="rounded-lg bg-blue-50 p-3 text-blue-600">
                  <LayoutGrid className="h-6 w-6" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="group border-0 bg-white shadow-md transition-all hover:shadow-xl">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-500">Current Page</p>
                  <p className="text-3xl font-bold text-gray-900">
                    {currentPage} / {totalPages || 1}
                  </p>
                </div>
                <div className="rounded-lg bg-purple-50 p-3 text-purple-600">
                  <Search className="h-6 w-6" />
                </div>
              </div>
              {searchQuery && (
                <p className="mt-1 text-xs text-gray-400">
                  filtered from {postsQuery.data?.length}
                </p>
              )}
            </CardContent>
          </Card>

          <Card className="group border-0 bg-white shadow-md transition-all hover:shadow-xl">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-500">API Status</p>
                  <div className="flex items-center gap-2">
                    <div className="h-2.5 w-2.5 rounded-full bg-green-500 shadow-lg shadow-green-500/50 animate-pulse" />
                    <p className="text-3xl font-bold text-gray-900">Online</p>
                  </div>
                </div>
                <div className="rounded-lg bg-green-50 p-3 text-green-600">
                  <CheckCircle className="h-6 w-6" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="group border-0 bg-white shadow-md transition-all hover:shadow-xl">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-500">Items/Page</p>
                  <p className="text-3xl font-bold text-gray-900">{itemsPerPage}</p>
                </div>
                <div className="rounded-lg bg-orange-50 p-3 text-orange-600">
                  <TrendingUp className="h-6 w-6" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Create Post Form */}
        <Card className="mb-8 overflow-hidden border-0 bg-white shadow-lg transition-all hover:shadow-xl">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-4">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-white/20 p-2">
                <Plus className="h-5 w-5 text-white" />
              </div>
              <h2 className="text-xl font-semibold text-white">
                Create New Post
              </h2>
            </div>
          </div>

          <CardContent className="p-6">
            <PostForm
              onSubmit={handleCreatePost}
              isLoading={createMutation.isPending}
            />
          </CardContent>
        </Card>

        {/* Search Bar */}
        <div className="mb-8">
          <SearchBar
            onSearch={handleSearch}
            totalResults={filteredPosts.length}
            placeholder="Search posts by title or content..."
          />
        </div>

        {/* Posts List */}
        <Card className="overflow-hidden border-0 bg-white shadow-lg transition-all hover:shadow-xl">
          <div className="border-b border-gray-100 bg-gray-50/50 px-6 py-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-blue-50 p-2">
                  <FileText className="h-5 w-5 text-blue-600" />
                </div>
                <h2 className="text-xl font-semibold text-gray-900">
                  {searchQuery ? "Search Results" : "All Posts"}
                </h2>
              </div>

              <div className="flex items-center gap-3">
                <Badge variant="secondary" className="gap-2 bg-blue-50 px-3 py-1.5 text-blue-700">
                  <FileText className="h-3.5 w-3.5" />
                  {filteredPosts.length} {filteredPosts.length === 1 ? "Post" : "Posts"}
                </Badge>
              </div>
            </div>
          </div>

          <CardContent className="p-0">
            {filteredPosts.length === 0 && searchQuery ? (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <div className="rounded-full bg-gray-100 p-4 mb-4">
                  <Search className="h-8 w-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-1">
                  No results found
                </h3>
                <p className="text-gray-500 mb-4">
                  No posts match "{searchQuery}"
                </p>
                <button
                  onClick={() => setSearchQuery("")}
                  className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                >
                  Clear search
                </button>
              </div>
            ) : (
              <>
                <PostList
                  posts={currentPosts}
                  onUpdate={handleUpdatePost}
                  onDelete={handleDeletePost}
                />

                {/* Pagination - Show if there are more posts than items per page */}
                {filteredPosts.length > itemsPerPage && (
                  <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={handlePageChange}
                    itemsPerPage={itemsPerPage}
                    totalItems={filteredPosts.length}
                    onItemsPerPageChange={handleItemsPerPageChange}
                  />
                )}
              </>
            )}
          </CardContent>
        </Card>
      </div>
    </main>
  );
}