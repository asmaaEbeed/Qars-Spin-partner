import React, { useState } from "react";
import PostSpecifications from "./PostSpecifications";
import PostForm from "../PostForm";
import PublishedOverview from "./post-overview-components/PublishedOverview";
import InternalInformation from "./post-overview-components/InternalInformation";
import InternalInfoModal from "../InternalInfoModal";

const PostOverview = ({
  currentPost,
  setModalOpen,
  setModalType,
  setModalData,
  setSelectedCover,
}) => {
  const [postFormModal, setPostFormModal] = useState(false);
  const [internalInfoModal, setInternalInfoModal] = useState(false)
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Car Information */}
      <div className="lg:col-span-2">
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 overflow-hidden">
          <div className="bg-gradient-to-r from-primary-500/10 to-indigo-500/10 px-6 py-4 border-b border-secondary-100">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-secondary-800">
                Car Information
              </h2>
              <div className="flex space-x-2">
                <div className="flex items-center space-x-2">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files[0];
                      if (file) {
                        setSelectedCover(file);
                        // Open modal to confirm upload
                        setModalType("uploadCover");
                        setModalOpen(true);
                      }
                    }}
                    className="hidden"
                    id="cover-upload"
                  />
                  <label
                    htmlFor="cover-upload"
                    className="px-3 py-1.5 text-xs bg-primary-100 text-primary-700 rounded-lg hover:bg-primary-200 transition-colors cursor-pointer"
                  >
                    Upload Cover
                  </label>
                </div>
                <button
                  onClick={() => setPostFormModal(true)}
                  className="px-3 py-1.5 text-xs bg-indigo-100 text-indigo-700 rounded-lg hover:bg-indigo-200 transition-colors"
                >
                  Modify Published Info
                </button>
                <button
                  onClick={() => setInternalInfoModal(true)}
                  className="px-3 py-1.5 text-xs bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition-colors"
                >
                  Modify Internal Info
                </button>
              </div>
            </div>
          </div>

          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Published Information */}
              <PublishedOverview currentPost={currentPost} />

              {/* Internal Information */}
              <InternalInformation currentPost={currentPost} />
            </div>
          </div>
        </div>
      </div>

      {/* Additional Specs */}
      <PostSpecifications currentPost={currentPost} />
      {postFormModal && (
        <PostForm post={currentPost} onClose={() => setPostFormModal(false)} />
      )}

{internalInfoModal && (
        <InternalInfoModal post={currentPost} onClose={() => setInternalInfoModal(false)} />
      )}
    </div>
  );
};

export default PostOverview;
