import React from "react";

const PublishedOverview = ({ currentPost }) => {
  return (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold text-secondary-800 pb-2 border-b border-secondary-200">
        Published Information
      </h3>

      <div className="space-y-4">
        <div className="space-y-4">
          <div className="bg-gray-100 rounded-lg p-4">
            <h4 className="text-sm font-semibold text-secondary-700 mb-3">
              Technical Description (English)
            </h4>
            <p className="text-secondary-600">
              {currentPost.Technical_Description_PL}
            </p>
          </div>
          <div dir="rtl" className="bg-gray-100 rounded-lg p-4">
            <h4 className="text-sm font-semibold text-secondary-700 mb-3">
              الوصف الفني (عربي)
            </h4>
            <p className="text-secondary-600">
              {currentPost.Technical_Description_SL}
            </p>
          </div>

          {/* Pricing Section */}
          <div className="bg-gray-100 rounded-lg p-4">
            <h4 className="text-sm font-semibold text-secondary-700 mb-3">
              Pricing Information
            </h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-secondary-600">Asking Price:</span>
                <span className="font-semibold text-primary-600">
                  ${currentPost.price}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-secondary-600">Minimum Price:</span>
                <span className="font-semibold text-secondary-800">
                  ${currentPost.Minimum_Price}
                </span>
              </div>
            </div>
          </div>

          {/* Vehicle Details Section */}
          <div className="bg-gray-100 rounded-lg p-4">
            <h4 className="text-sm font-semibold text-secondary-700 mb-3">
              Vehicle Details
            </h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-secondary-600">Mileage:</span>
                <span className="font-medium text-secondary-800">
                  {currentPost.mileage} km
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-secondary-600">Warranty:</span>
                <span
                  className={`font-medium ${
                    currentPost.warranty ? "text-green-600" : "text-red-600"
                  }`}
                >
                  {currentPost.warranty ? "Available" : "Not Available"}
                </span>
              </div>
            </div>
          </div>

          {/* Colors Section */}
          <div className="bg-gray-100 rounded-lg p-4">
            <h4 className="text-sm font-semibold text-secondary-700 mb-3">
              Colors
            </h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between items-center">
                <span className="text-secondary-600">Interior:</span>
                <div className="flex items-center space-x-2">
                  <div
                    className="w-4 h-4 rounded-full border border-secondary-300"
                    style={{
                      backgroundColor: currentPost.color_interior,
                    }}
                  ></div>
                  <span className="font-medium text-secondary-800 capitalize">
                    {currentPost.color_interior || "Not specified"}
                  </span>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-secondary-600">Exterior:</span>
                <div className="flex items-center space-x-2">
                  <div
                    className="w-4 h-4 rounded-full border border-secondary-300"
                    style={{
                      backgroundColor: currentPost.color_exterior,
                    }}
                  ></div>
                  <span className="font-medium text-secondary-800 capitalize">
                    {currentPost.color_exterior || "Not specified"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PublishedOverview;
