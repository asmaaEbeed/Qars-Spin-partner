import React from "react";

const PostOffers = ({ currentPost }) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 overflow-hidden">
        <div className="bg-gradient-to-r from-primary-500/10 to-indigo-500/10 px-6 py-4 border-b border-secondary-100">
          <h2 className="text-lg font-bold text-secondary-800">
            Sale Information
          </h2>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            <div className="bg-primary-50 p-4 rounded-lg">
              <h3 className="text-sm font-medium text-secondary-600">
                Asking Price
              </h3>
              <p className="text-2xl font-bold text-primary-600">
                ${currentPost.price}
              </p>
            </div>
            <div className="bg-primary-50 p-4 rounded-lg">
              <h3 className="text-sm font-medium text-secondary-600">
                Minimum Price
              </h3>
              <p className="text-xl font-semibold text-secondary-800">
                ${currentPost.Minimum_Price}
              </p>
            </div>
            <div className="bg-primary-50 p-4 rounded-lg">
              <h3 className="text-sm font-medium text-secondary-600">Status</h3>
              <p className="text-xl font-semibold text-secondary-800">
                {currentPost.Post_Status}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="lg:col-span-2 bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 overflow-hidden">
        <div className="bg-gradient-to-r from-primary-500/10 to-indigo-500/10 px-6 py-4 border-b border-secondary-100">
          <h2 className="text-lg font-bold text-secondary-800">Offers List</h2>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            <div className="p-4 rounded-lg">
              <p className="text-secondary-500">
                No offers have been made for this car yet.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 overflow-hidden">
        <div className="bg-gradient-to-r from-primary-500/10 to-indigo-500/10 px-6 py-4 border-b border-secondary-100">
          <h2 className="text-lg font-bold text-secondary-800">
            Offers Summary
          </h2>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-secondary-600">Post Views:</span>
                <span className="font-semibold text-secondary-800">
                  {currentPost.visits_count || 0}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-secondary-600">Bidders Count:</span>
                <span className="font-semibold text-secondary-800">
                  {currentPost.bidders_count || 0}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-secondary-600">Offers Count:</span>
                <span className="font-semibold text-secondary-800">
                  {currentPost.offers_count || 0}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-secondary-600">Least Price:</span>
                <span className="font-semibold text-secondary-800">
                  ${currentPost.least_price || 'N/A'}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-secondary-600">Highest Price:</span>
                <span className="font-semibold text-secondary-800">
                  ${currentPost.highest_price || 'N/A'}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-secondary-600">Avg Price:</span>
                <span className="font-semibold text-secondary-800">
                  ${currentPost.avg_price || 'N/A'}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-secondary-600">First Offer:</span>
                <span className="font-semibold text-secondary-800">
                  {currentPost.first_offer_date || 'N/A'}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-secondary-600">Latest Offer:</span>
                <span className="font-semibold text-secondary-800">
                  {currentPost.latest_offer_date || 'N/A'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostOffers;
