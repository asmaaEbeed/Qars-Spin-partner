import React, { useState } from 'react';
import { usePosts } from '../../context/PostsContext';

const PostDetailsModals = ({ currentPost, onClose, modalType, modalData, setModalData, selectedCover }) => {
  const { updatePost } = usePosts();
  const [loading, setLoading] = useState(false);
  console.log(selectedCover)

  const handleModalSubmit = async (type, data) => {
    setLoading(true);
    try {
      await updatePost(currentPost.id, data);
      onClose();
    } catch (error) {
      console.error('Error updating post:', error);
    } finally {
      setLoading(false);
    }
  };

  const modalContent = {
    uploadCover: (
      <div className="max-w-md w-full mx-auto bg-white rounded-xl shadow-xl p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900">Upload Cover Image</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-500">
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="space-y-4">
          <div>
            <p className="text-sm text-gray-600">
              {selectedCover ? selectedCover.name : 'No file selected'}
            </p>
            <div className="mt-4">
              <button
                onClick={async () => {
                  const formData = new FormData();
                  formData.append('cover', selectedCover);
                  
                  try {
                    setLoading(true);
                    await handleModalSubmit('uploadCover', formData);
                    setModalData({});
                    onClose();
                  } catch (error) {
                    console.error('Error uploading cover:', error);
                  } finally {
                    setLoading(false);
                  }
                }}
                disabled={!selectedCover}
                className={`w-full px-4 py-2 rounded-lg ${
                  !selectedCover
                    ? 'bg-gray-300 cursor-not-allowed'
                    : 'bg-primary-600 text-white hover:bg-primary-700'
                } transition-colors`}
              >
                {loading ? 'Uploading...' : 'Upload Cover'}
              </button>
            </div>
          </div>
        </div>
      </div>
    ),
    requests: (
      <div className="max-w-md w-full mx-auto bg-white rounded-xl shadow-xl p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900">Requests</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-500">
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="space-y-4">
          <button
            onClick={() => handleModalSubmit('requests', { tag: 'New' })}
            className="w-full px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
          >
            Request New Tag
          </button>
          <button
            onClick={() => handleModalSubmit('requests', { tag: 'Inspected' })}
            className="w-full px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
          >
            Request Inspected Tag
          </button>
          <button
            onClick={() => handleModalSubmit('requests', { pinToTop: true })}
            className="w-full px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
          >
            Request Featured Status
          </button>
        </div>
      </div>
    ),

    status: (
      <div className="max-w-md w-full mx-auto bg-white rounded-xl shadow-xl p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900">Status Changes</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-500">
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="space-y-4">
          <button
            onClick={() => handleModalSubmit('status', { status: 'Pending', Post_Status: 'Pending' })}
            className="w-full px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
          >
            Send Post for Review
          </button>
          <button
            onClick={() => handleModalSubmit('status', { status: 'Approved', Post_Status: 'Active' })}
            className="w-full px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
          >
            Mark Post as Approved
          </button>
          <button
            onClick={() => handleModalSubmit('status', { status: 'Rejected', Post_Status: 'Rejected' })}
            className="w-full px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
          >
            Reject This Post
          </button>
          <button
            onClick={() => handleModalSubmit('status', { status: 'Suspended', Post_Status: 'Suspended' })}
            className="w-full px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
          >
            Suspend This Post
          </button>
          <button
            onClick={() => handleModalSubmit('status', { status: 'Archived', Post_Status: 'Archived' })}
            className="w-full px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
          >
            Move Post to Archive
          </button>
        </div>
      </div>
    ),

    suspension: (
      <div className="max-w-md w-full mx-auto bg-white rounded-xl shadow-xl p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900">Suspend Post</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-500">
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-secondary-600 mb-2">Reason for Suspension</label>
            <textarea
              value={modalData.reason || ''}
              onChange={(e) => setModalData({ ...modalData, reason: e.target.value })}
              className="w-full px-4 py-2 bg-primary-50 border border-primary-200 rounded-lg"
              rows="4"
            ></textarea>
          </div>
          <button
            onClick={() => handleModalSubmit('suspension', { status: 'Suspended', Post_Status: 'Suspended', ...modalData })}
            className="w-full px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
          >
            {loading ? 'Suspending...' : 'Suspend Post'}
          </button>
        </div>
      </div>
    ),

    rejection: (
      <div className="max-w-md w-full mx-auto bg-white rounded-xl shadow-xl p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900">Reject Post</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-500">
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-secondary-600 mb-2">Reason for Rejection</label>
            <textarea
              value={modalData.reason || ''}
              onChange={(e) => setModalData({ ...modalData, reason: e.target.value })}
              className="w-full px-4 py-2 bg-primary-50 border border-primary-200 rounded-lg"
              rows="4"
            ></textarea>
          </div>
          <button
            onClick={() => handleModalSubmit('rejection', { status: 'Rejected', Post_Status: 'Rejected', ...modalData })}
            className="w-full px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
          >
            {loading ? 'Rejecting...' : 'Reject Post'}
          </button>
        </div>
      </div>
    )
  };

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="relative">
        {modalContent[modalType]}
      </div>
    </div>
  );
};

export default PostDetailsModals;
