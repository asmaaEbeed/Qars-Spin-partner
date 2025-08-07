import React, { useState, useMemo } from "react";
import { usePosts } from "../context/PostsContext";
import MainLayout from "../components/layout/MainLayout";
import PostCard from "../components/posts/PostCard";
import PostSearch from "../components/posts/PostSearch";
import PostForm from "../components/posts/PostForm";
import { Link } from "react-router-dom";

const PostsManagement = () => {
  const {
    posts,
    loading,
    error,
    filters,
    setFilters,
    fetchPosts,
    updatePost,
    deletePost,
  } = usePosts();

  const [showModal, setShowModal] = useState(false);
  const [selectedPost, setSelectedPost] = useState(null);

  // Filter posts based on filters
  const filteredPosts = useMemo(() => {
    if (!filters) return posts;

    return posts.filter((post) => {
      let matchesSearch = false;
      if (filters.searchBy && filters.searchTerm) {
        if (filters.searchBy === "ownerMobile") {
          matchesSearch = post.ownerMobile.includes(filters.searchTerm);
        } else if (filters.searchBy === "postCode") {
          matchesSearch = post.code.includes(filters.searchTerm);
        }
      } else {
        matchesSearch = true;
      }

      const matchesCategory =
        !filters.category || post.category === filters.category;
      const matchesStatus = !filters.status || post.status === filters.status;
      const matchesYear = !filters.year || post.year === filters.year;
      const matchesPinToTop =
        !filters.pinToTop || post.pinToTop === filters.pinToTop;

      return (
        matchesSearch &&
        matchesCategory &&
        matchesStatus &&
        matchesYear &&
        matchesPinToTop
      );
    });
  }, [posts, filters]);

  // Sort posts based on sortBy
  const sortedPosts = useMemo(() => {
    if (!filters?.sortBy) return filteredPosts;

    return [...filteredPosts].sort((a, b) => {
      switch (filters.sortBy) {
        case "newest":
          return new Date(b.createdAt) - new Date(a.createdAt);
        case "oldest":
          return new Date(a.createdAt) - new Date(b.createdAt);
        default:
          return 0;
      }
    });
  }, [filteredPosts, filters?.sortBy]);

  const handleFilterChange = (newFilters) => {
    setFilters((prev) => ({
      ...prev,
      ...newFilters,
    }));
  };

  const handleSortChange = (sortBy) => {
    handleFilterChange({ sortBy });
  };

  const handleYearChange = (year) => {
    handleFilterChange({ year });
  };

  const handleDeletePost = async (postId) => {
    try {
      await deletePost(postId);
      await fetchPosts();
    } catch (err) {
      console.error("Error deleting post:", err);
      alert("Failed to delete post");
    }
  };

  return (
    <MainLayout>
      <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-indigo-50">
        {/* Header Section */}
        <div className="bg-white/80 backdrop-blur-sm shadow-lg border-b border-white/20 top-16 z-40">
          <div className="max-w-7xl mx-auto px-6 py-6">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
              {/* Title Section */}
              <div className="flex items-center space-x-4">
                <div className="h-12 w-12 bg-gradient-to-br from-primary-400 to-primary-600 rounded-xl flex items-center justify-center shadow-lg">
                  <svg
                    className="h-6 w-6 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                    />
                  </svg>
                </div>
                <div>
                  <h1 className="text-2xl lg:text-3xl font-bold bg-gradient-to-r from-secondary-800 to-primary-700 bg-clip-text text-transparent">
                    Cars For Sale Management
                  </h1>
                  <p className="text-secondary-600 text-sm lg:text-base mt-1">
                    Manage your car listings and track their performance
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  to="/dashboard"
                  className="inline-flex items-center justify-center px-6 py-3 border border-secondary-200 text-sm font-medium rounded-xl text-secondary-700 bg-white/70 hover:bg-white hover:shadow-md transition-all duration-200"
                >
                  <svg
                    className="w-4 h-4 mr-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M10 19l-7-7m0 0l7-7m-7 7h18"
                    />
                  </svg>
                  Back to Dashboard
                </Link>
                <button
                  onClick={() => {
                    setSelectedPost(null);
                    setShowModal(true);
                  }}
                  className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium rounded-xl text-white bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 shadow-lg hover:shadow-xl transition-all duration-200 transform hover:-translate-y-0.5"
                >
                  <svg
                    className="w-4 h-4 mr-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M12 4v16m8-8H4"
                    />
                  </svg>
                  Add New Post
                </button>
              </div>
              
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Filters Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg border border-white/20 lg:sticky lg:top-32 overflow-hidden">
                <div className="px-4 py-3 border-b border-secondary-100">
                  <div className="flex items-center">
                    <div className="h-6 w-6 bg-gradient-to-br from-primary-400 to-primary-600 rounded-lg flex items-center justify-center mr-2">
                      <svg
                        className="h-3 w-3 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"
                        />
                      </svg>
                    </div>
                    <h2 className="text-sm font-semibold text-secondary-800">
                      Search & Filter
                    </h2>
                  </div>
                </div>
                <div className="px-4 py-3">
                  <PostSearch
                    filters={filters}
                    onFilterChange={handleFilterChange}
                    onSortChange={handleSortChange}
                    onYearChange={handleYearChange}
                  />
                </div>
              </div>
            </div>

            {/* Posts Grid */}
            <div className="lg:col-span-3">
              <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg border border-white/20 overflow-hidden">
                {/* Grid Header */}
                <div className="px-6 py-4 border-b border-secondary-100">
                  <div className="flex items-center justify-between">
                    <h2 className="text-lg font-semibold text-secondary-800">
                      Car Listings
                    </h2>
                    <div className="flex items-center space-x-4">
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-primary-100 text-primary-800">
                        {sortedPosts.length}{" "}
                        {sortedPosts.length === 1 ? "listing" : "listings"}{" "}
                        found
                      </span>
                      {filters && Object.keys(filters).length > 0 && (
                        <button
                          onClick={() => setFilters({})}
                          className="text-xs text-secondary-500 hover:text-secondary-700 underline"
                        >
                          Clear all filters
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                {/* Content Area */}
                <div className="p-6">
                  {loading ? (
                    <div className="flex flex-col items-center justify-center py-20">
                      <div className="relative">
                        <div className="animate-spin rounded-full h-16 w-16 border-4 border-primary-200"></div>
                        <div className="animate-spin rounded-full h-16 w-16 border-4 border-primary-500 border-t-transparent absolute top-0"></div>
                      </div>
                      <p className="mt-6 text-lg font-medium text-secondary-600">
                        Loading car listings...
                      </p>
                      <p className="text-secondary-500">
                        Please wait while we fetch your data
                      </p>
                    </div>
                  ) : error ? (
                    <div className="flex flex-col items-center justify-center py-20">
                      <div className="h-16 w-16 bg-red-100 rounded-2xl flex items-center justify-center mb-4">
                        <svg
                          className="h-8 w-8 text-red-500"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"
                          />
                        </svg>
                      </div>
                      <p className="text-lg font-semibold text-red-600 mb-2">
                        Oops! Something went wrong
                      </p>
                      <p className="text-secondary-500 text-center">{error}</p>
                    </div>
                  ) : sortedPosts.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-20">
                      <div className="h-20 w-20 bg-secondary-100 rounded-2xl flex items-center justify-center mb-6">
                        <svg
                          className="h-10 w-10 text-secondary-400"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                          />
                        </svg>
                      </div>
                      <h3 className="text-xl font-semibold text-secondary-700 mb-2">
                        No car listings found
                      </h3>
                      <p className="text-secondary-500 mb-6 text-center">
                        {filters && Object.keys(filters).length > 0
                          ? "Try adjusting your search filters or clear all filters to see more results"
                          : "Start by creating your first car listing to showcase your vehicles"}
                      </p>
                      <button
                        onClick={() => {
                          setSelectedPost(null);
                          setShowModal(true);
                        }}
                        className="inline-flex items-center px-6 py-3 border border-transparent text-sm font-semibold rounded-xl text-white bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 shadow-lg hover:shadow-xl transition-all duration-200"
                      >
                        <svg
                          className="mr-2 h-5 w-5"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M12 4v16m8-8H4"
                          />
                        </svg>
                        Create First Listing
                      </button>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                      {sortedPosts.map((post) => (
                        <PostCard
                          key={post.id}
                          post={post}
                          onDelete={handleDeletePost}
                          onEdit={() => {
                            setSelectedPost(post);
                            setShowModal(true);
                          }}
                        />
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Modal */}
        {showModal && (
          <PostForm
            onClose={() => {
              setShowModal(false);
              setSelectedPost(null);
            }}
            post={selectedPost}
          />
        )}
      </div>
    </MainLayout>
  );
};

export default PostsManagement;
