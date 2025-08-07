import React, { useState, useEffect } from "react";
import { usePosts } from "../../context/PostsContext";
import { useParams } from "react-router-dom";
import MainLayout from "../layout/MainLayout";
import PostDetailsModals from "./PostDetailsModals";
import PostHeader from "./details/PostHeader";
import PostTabs from "./details/PostTabs";
import PostSpecifications from "./details/PostSpecifications";
import PostMedia from "./details/PostMedia";
import PostOffers from "./details/PostOffers";
import CarComparison from "./details/features/CarComparison";
import PostOverview from "./details/PostOverview";

const PostDetails = () => {
  const { posts } = usePosts();
  const { code } = useParams();
  const [currentPost, setCurrentPost] = useState(null);
  const [activeTab, setActiveTab] = useState("overview");
  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState("");
  const [modalData, setModalData] = useState({});
  const [selectedCover, setSelectedCover] = useState(null);

  useEffect(() => {
    const post = posts.find((p) => p.id === parseInt(code));
    setCurrentPost(post);
  }, [posts, code]);

  if (!currentPost) {
    return (
      <MainLayout>
        <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-indigo-50 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-16 w-16 border-4 border-primary-500 border-t-transparent mx-auto mb-4"></div>
            <p className="text-lg font-medium text-secondary-600">
              Loading car details...
            </p>
          </div>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      {/* Action Modals */}
      {modalOpen && (
        <div className="fixed inset-0 bg-secondary-900/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <PostDetailsModals
            currentPost={currentPost}
            onClose={() => setModalOpen(false)}
            modalType={modalType}
            modalData={modalData}
            setModalData={setModalData}
            selectedCover={selectedCover}
          />
        </div>
      )}

      <div className="bg-gradient-to-br from-primary-50 via-white to-indigo-50">
        {/* Header Section with Hero Background */}
        <PostHeader currentPost={currentPost} />

        {/* Tabs Navigation */}
        <PostTabs
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          currentPost={currentPost}
          setModalOpen={setModalOpen}
          setModalType={setModalType}
          setModalData={setModalData}
        />
      </div>

      {/* Tab Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Overview/Specs Tab */}
        {activeTab === "overview" && (
          <PostOverview
            currentPost={currentPost}
            setModalOpen={setModalOpen}
            setModalType={setModalType}
            setModalData={setModalData}
            setSelectedCover={setSelectedCover}
          />
        )}
        {activeTab === "offers" && <PostOffers currentPost={currentPost} />}
        {activeTab === "media" && <PostMedia currentPost={currentPost} />}
        {activeTab === "compare" && <CarComparison currentPost={currentPost} />}
      </div>
    </MainLayout>
  );
};

export default PostDetails;
