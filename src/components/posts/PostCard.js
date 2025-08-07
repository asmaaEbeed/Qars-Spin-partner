import React from "react";
import { ClockIcon, PencilIcon, TrashIcon, CurrencyDollarIcon, TruckIcon, DocumentIcon } from "@heroicons/react/24/outline";
import { Link } from "react-router-dom";

const PostCard = ({ post, onDelete, onEdit }) => {
  const statusColors = {
    Approved: { bg: "bg-green-50", text: "text-green-800", border: "border-green-200" },
    Pending: { bg: "bg-yellow-50", text: "text-yellow-800", border: "border-yellow-200" },
    Rejected: { bg: "bg-red-50", text: "text-red-800", border: "border-red-200" },
    Draft: { bg: "bg-gray-50", text: "text-gray-800", border: "border-gray-200" }
  };

  const status = post.status || "Draft";
  const statusStyle = statusColors[status] || statusColors.Draft;

  return (
    <Link to={`/posts/${post.id}`} className="bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-200 overflow-hidden">
      {/* Image Section */}
      <div className="relative h-40 bg-gray-100">
        <img
          src={post.images?.[0] || "/assets/images/placeholder-car.jpg"}
          alt={post.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-3 left-3">
          <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${statusStyle.bg} ${statusStyle.text} ${statusStyle.border}`}>
            {status}
          </span>
        </div>
      </div>

      {/* Content Section */}
      <div className="p-4">
        {/* Title and Category */}
        <div className="mb-3">
          <h3 className="text-lg font-semibold text-gray-900 line-clamp-1">
            {post.car_name}
          </h3>
          <p className="text-sm text-gray-500">{post.category}</p>
        </div>

        {/* Price and Mileage */}
        <div className="grid grid-cols-3 gap-4 mb-4">
          <div className="bg-gray-50 p-2 rounded-lg">
            <div className="flex items-center space-x-2">
              <CurrencyDollarIcon className="h-5 w-5 text-primary-600" />
              <div>
                <p className="text-xs text-gray-500">Price</p>
                <p className="text-sm font-medium text-gray-900">
                  ${post.price?.toLocaleString() || 'N/A'}
                </p>
              </div>
            </div>
          </div>
          <div className="bg-gray-50 p-2 rounded-lg">
            <div className="flex items-center space-x-2">
              <TruckIcon className="h-5 w-5 text-primary-600" />
              <div>
                <p className="text-xs text-gray-500">Mileage</p>
                <p className="text-sm font-medium text-gray-900">
                  {post.mileage ? `${post.mileage.toLocaleString()} km` : 'N/A'}
                </p>
              </div>
            </div>
          </div>
          <div className="bg-gray-50 p-2 rounded-lg">
            <div className="flex items-center space-x-2">
              <DocumentIcon className="h-5 w-5 text-primary-600" />
              <div>
                <p className="text-xs text-gray-500">Post Code</p>
                <p className="text-sm font-medium text-gray-900">
                  {post.code}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-gray-100 pt-3">
          <div className="flex items-center text-sm text-gray-500">
            <ClockIcon className="h-4 w-4 mr-1" />
            <span>
              {new Date(post.createdAt).toLocaleString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric"
              })}
            </span>
          </div>
          <div className="flex space-x-2">
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onEdit(e);
              }}
              className="p-2  text-primary-600 bg-primary-50 hover:bg-primary-600 hover:text-white rounded-full transition-colors"
              title="Edit post"
            >
              <PencilIcon className="h-4 w-4" />
            </button>
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                if (window.confirm('Are you sure you want to delete this post?')) {
                  onDelete(e);
                }
              }}
              className="p-2 text-red-600 bg-red-50 hover:bg-red-600 hover:text-white rounded-full transition-colors"
              title="Delete post"
            >
              <TrashIcon className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default PostCard;
