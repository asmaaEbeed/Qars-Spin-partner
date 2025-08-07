import React, { useState, useCallback, useRef } from 'react';
import { useDropzone } from 'react-dropzone';
import { FiUpload, FiX, FiImage, FiRotateCw } from 'react-icons/fi';

const MediaTab = () => {
  const [activeTab, setActiveTab] = useState('photos');
  const [uploadedPhotos, setUploadedPhotos] = useState([]);
  const [uploaded360Views, setUploaded360Views] = useState([]);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  
  // Refs for file inputs
  const photoInputRef = useRef(null);
  const view360InputRef = useRef(null);

  const onDropPhotos = useCallback((acceptedFiles) => {
    const newPhotos = acceptedFiles.map(file => ({
      file,
      preview: URL.createObjectURL(file),
      type: 'photo',
      id: Math.random().toString(36).substr(2, 9)
    }));
    setUploadedPhotos(prev => [...prev, ...newPhotos]);
    // Simulate upload progress
    simulateUpload(newPhotos);
  }, []);

  const onDrop360 = useCallback((acceptedFiles) => {
    const new360Views = acceptedFiles.map(file => ({
      file,
      preview: URL.createObjectURL(file),
      type: '360',
      id: Math.random().toString(36).substr(2, 9)
    }));
    setUploaded360Views(prev => [...prev, ...new360Views]);
    // Simulate upload progress
    simulateUpload(new360Views);
  }, []);

  const simulateUpload = (files) => {
    setIsUploading(true);
    let progress = 0;
    const interval = setInterval(() => {
      progress += 10;
      setUploadProgress(progress);
      if (progress >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          setIsUploading(false);
          setUploadProgress(0);
        }, 500);
      }
    }, 200);
  };

  const removeMedia = (id, type) => {
    if (type === 'photo') {
      setUploadedPhotos(prev => prev.filter(photo => photo.id !== id));
    } else {
      setUploaded360Views(prev => prev.filter(view => view.id !== id));
    }
  };

  const { getRootProps: getRootPropsPhotos, isDragActive: isDragActivePhotos } = useDropzone({
    onDrop: onDropPhotos,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.webp']
    },
    multiple: true,
    noClick: true, // Prevent click events from opening the file dialog
    noKeyboard: true // Prevent keyboard events from opening the file dialog
  });

  const { getRootProps: getRootProps360, isDragActive: isDragActive360 } = useDropzone({
    onDrop: onDrop360,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.webp']
    },
    multiple: true,
    noClick: true, // Prevent click events from opening the file dialog
    noKeyboard: true // Prevent keyboard events from opening the file dialog
  });
  
  const handleClickUpload = (type) => {
    if (type === 'photo') {
      photoInputRef.current?.click();
    } else {
      view360InputRef.current?.click();
    }
  };
  
  const handleFileChange = (e, type) => {
    const files = Array.from(e.target.files);
    if (files.length > 0) {
      if (type === 'photo') {
        onDropPhotos(files);
      } else {
        onDrop360(files);
      }
    }
    // Reset the input value to allow selecting the same file again
    e.target.value = null;
  };

  const renderUploadZone = (type) => {
    const isPhoto = type === 'photo';
    const props = isPhoto ? getRootPropsPhotos() : getRootProps360();
    const isDragActive = isPhoto ? isDragActivePhotos : isDragActive360;
    const items = isPhoto ? uploadedPhotos : uploaded360Views;
    const title = isPhoto ? 'Photos' : '360° Views';
    const inputRef = isPhoto ? photoInputRef : view360InputRef;

    return (
      <div className="space-y-4">
        <div
          {...props}
          onClick={() => handleClickUpload(type)}
          className={`border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-colors ${
            isDragActive ? 'border-primary-500 bg-primary-50' : 'border-secondary-200 hover:border-primary-300'
          }`}
        >
          <div className="flex flex-col items-center justify-center space-y-2">
            <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center text-primary-600">
              <FiUpload className="w-5 h-5" />
            </div>
            <h4 className="font-medium text-secondary-700">
              {isDragActive ? 'Drop files here' : `Drag & drop ${isPhoto ? 'photos' : '360° views'} or click to browse`}
            </h4>
            <p className="text-sm text-secondary-500">
              {isPhoto ? 'JPG, PNG, or WebP (max 10MB each)' : 'Upload 360° view images (equirectangular format)'}
            </p>
          </div>
          <input
            type="file"
            ref={inputRef}
            onChange={(e) => handleFileChange(e, type)}
            accept="image/jpeg, image/png, image/webp"
            multiple
            className="hidden"
          />
        </div>

        {isUploading && (
          <div className="mt-4">
            <div className="h-2 bg-secondary-100 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-primary-500 to-primary-600 transition-all duration-300"
                style={{ width: `${uploadProgress}%` }}
              ></div>
            </div>
            <p className="text-xs text-secondary-500 mt-1 text-right">Uploading... {uploadProgress}%</p>
          </div>
        )}

        {items.length > 0 && (
          <div className="mt-6">
            <h4 className="text-sm font-medium text-secondary-700 mb-3">Uploaded {title} ({items.length})</h4>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {items.map((item) => (
                <div key={item.id} className="relative group">
                  <div className="aspect-square bg-secondary-50 rounded-lg overflow-hidden">
                    <img
                      src={item.preview}
                      alt={item.type === 'photo' ? 'Uploaded photo' : '360° view'}
                      className="w-full h-full object-cover"
                    />
                    {item.type === '360' && (
                      <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                        <FiRotateCw className="w-6 h-6 text-white" />
                      </div>
                    )}
                  </div>
                  <button
                    onClick={() => removeMedia(item.id, item.type === 'photo' ? 'photo' : '360')}
                    className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-md"
                  >
                    <FiX className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 overflow-hidden">
      <div className="bg-gradient-to-r from-primary-500/10 to-indigo-500/10 px-6 py-4 border-b border-secondary-100">
        <h3 className="text-lg font-semibold text-secondary-800">Media & 360° View</h3>
      </div>
      
      <div className="p-6">
        {/* Tabs */}
        <div className="flex border-b border-secondary-200 mb-6">
          <button
            onClick={() => setActiveTab('photos')}
            className={`px-4 py-2.5 text-sm font-medium transition-colors ${
              activeTab === 'photos'
                ? 'text-primary-600 border-b-2 border-primary-500'
                : 'text-secondary-600 hover:text-secondary-900'
            }`}
          >
            <div className="flex items-center space-x-2">
              <FiImage className="w-4 h-4" />
              <span>Photos</span>
            </div>
          </button>
          <button
            onClick={() => setActiveTab('360')}
            className={`px-4 py-2.5 text-sm font-medium transition-colors ${
              activeTab === '360'
                ? 'text-primary-600 border-b-2 border-primary-500'
                : 'text-secondary-600 hover:text-secondary-900'
            }`}
          >
            <div className="flex items-center space-x-2">
              <FiRotateCw className="w-4 h-4" />
              <span>360° Views</span>
            </div>
          </button>
        </div>

        {/* Tab Content */}
        <div className="space-y-6">
          {activeTab === 'photos' ? renderUploadZone('photo') : renderUploadZone('360')}
          
          <div className="pt-4 border-t border-secondary-100">
            <button
              disabled={isUploading}
              className={`px-6 py-2.5 rounded-lg font-medium transition-colors flex items-center space-x-2 ${
                isUploading
                  ? 'bg-secondary-100 text-secondary-400 cursor-not-allowed'
                  : 'bg-primary-500 text-white hover:bg-primary-600'
              }`}
            >
              {isUploading ? (
                <>
                  <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <span>Uploading...</span>
                </>
              ) : (
                <>
                  <FiUpload className="w-4 h-4" />
                  <span>Save Changes</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MediaTab;