import React from "react";
import BgImage from "../../../assets/images/Profile_Background.jpg";
import { Link } from "react-router-dom";

const PostHeader = ({ currentPost }) => {
  const getStatusBadge = (status) => {
    const statusStyles = {
      Approved: "bg-green-100 text-green-800 border-green-200",
      Pending: "bg-yellow-100 text-yellow-800 border-yellow-200",
      Draft: "bg-gray-100 text-gray-800 border-gray-200",
      Rejected: "bg-red-100 text-red-800 border-red-200",
    };
    return statusStyles[status] || "bg-gray-100 text-gray-800 border-gray-200";
  };

  const getTagBadge = (tag) => {
    const tagStyles = {
      New: "bg-emerald-500 text-white",
      Inspected: "bg-amber-500 text-white",
      Sold: "bg-red-500 text-white",
    };
    return tagStyles[tag] || "bg-gray-500 text-white";
  };
  return (
    <div className="relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 bg-gradient-to-r z-10 from-secondary-900/90 to-black-600/90"></div>
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(${currentPost.Square_Image_URL})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      ></div>

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-6 py-16 z-20">
        {/* Breadcrumb */}
        <div className="mb-8">
          <nav className="flex items-center space-x-2 text-sm">
            <Link
              to="/dashboard"
              className="text-white/70 hover:text-white transition-colors"
            >
              Dashboard
            </Link>
            <svg
              className="h-4 w-4 text-white/50"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M9 5l7 7-7 7"
              />
            </svg>
            <Link
              to="/posts"
              className="text-white/70 hover:text-white transition-colors"
            >
              Posts
            </Link>
            <svg
              className="h-4 w-4 text-white/50"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M9 5l7 7-7 7"
              />
            </svg>
            <span className="text-white font-medium">
              {currentPost.Car_Name_PL || "Car Details"}
            </span>
          </nav>
        </div>

        {/* Hero Content */}
        <div className="flex flex-col lg:flex-row items-start lg:items-center space-y-6 lg:space-y-0 lg:space-x-8">
          {/* Car Image */}
          <div className="flex-shrink-0">
            <div className="w-48 h-36 lg:w-64 lg:h-48 relative rounded-2xl overflow-hidden shadow-2xl border border-white/20">
              {currentPost.Square_Image_URL ? (
                <img
                  src={currentPost.Square_Image_URL}
                  alt="Car Cover"
                  className="absolute inset-0 w-full h-full object-cover"
                  onError={(e) => {
                    e.currentTarget.src = BgImage;
                  }}
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary-500/10 to-indigo-500/10 border border-secondary-200 rounded-xl">
                  <svg
                    className="h-16 w-16 text-white/50"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                </div>
              )}
            </div>
          </div>

          {/* Car Info */}
          <div className="flex-1 min-w-0">
            <div className="space-y-4">
              <div>
                <h1 className="text-3xl lg:text-4xl font-bold text-white mb-2">
                  {currentPost.Car_Name_PL}
                </h1>
                <p className="text-xl text-white/80">{currentPost.title}</p>
              </div>

              {/* Status and Tags */}
              <div className="flex flex-wrap gap-3">
                <span
                  className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${getStatusBadge(
                    currentPost.Post_Status
                  )}`}
                >
                  {currentPost.status}
                </span>

                {currentPost.Tag && (
                  <span
                    className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getTagBadge(
                      currentPost.Tag
                    )}`}
                  >
                    {currentPost.Tag === "New" && "Brand New"}
                    {currentPost.Tag === "Inspected" && "Inspected"}
                    {currentPost.Tag === "Sold" && "Sold"}
                  </span>
                )}

                {currentPost.pinToTop && (
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-red-500 text-white">
                    <svg
                      className="h-4 w-4 mr-1"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
                      />
                    </svg>
                    Featured
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="flex-shrink-0">
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                <p className="text-white/70 text-sm">Category</p>
                <p className="text-white font-semibold">
                  {currentPost.category}
                </p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                <p className="text-white/70 text-sm">Post Code</p>
                <p className="text-white font-semibold">{currentPost.code}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostHeader;
