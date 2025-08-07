import { PhotoIcon, XMarkIcon } from "@heroicons/react/24/outline";
import React, { useCallback, useState } from "react";

const PostMedia = ({ currentPost }) => {
  const [errors, setErrors] = useState({});
  const [formData, setFormData] = useState({
    ...currentPost,
    images: currentPost?.images || [],
  });
  const validationRules = {
    images: { required: true, maxCount: 10 },
  };
  const validateForm = useCallback(() => {
    const newErrors = {};
    let isValid = true;

    Object.keys(validationRules).forEach((field) => {
      const error = validateField(field, formData[field], formData);
      if (error) {
        newErrors[field] = error;
        isValid = false;
      }
    });
    console.log(newErrors);
    setErrors(newErrors);
    return isValid;
  }, [formData]);

  // Helper function to validate a field
  const validateField = (name, value, formData) => {
    if (name === "images" && value.length > validationRules.images.maxCount)
      return `Maximum ${validationRules.images.maxCount} images allowed`;
    return "";
  };

  const removeImage = (indexToRemove) => {
    setFormData((prev) => ({
      ...prev,
      images: prev.images.filter((_, index) => index !== indexToRemove),
    }));
  };

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    // Check total images won't exceed max
    const totalImages = formData.images.length + files.length;
    if (totalImages > validationRules.images.maxCount) {
      setErrors((prev) => ({
        ...prev,
        images: `Maximum ${validationRules.images.maxCount} images allowed`,
      }));
      return;
    }

    const newImages = [];
    let loadedCount = 0;

    files.forEach((file) => {
      // Basic file type validation
      if (!file.type.startsWith("image/")) {
        setErrors((prev) => ({
          ...prev,
          images: "Only image files are allowed",
        }));
        return;
      }

      const reader = new FileReader();
      reader.onload = (event) => {
        newImages.push(event.target.result);
        loadedCount++;

        if (loadedCount === files.length) {
          setFormData((prev) => ({
            ...prev,
            images: [...prev.images, ...newImages],
          }));
          // Clear any previous image errors
          setErrors((prev) => ({
            ...prev,
            images: "",
          }));
        }
      };
      reader.readAsDataURL(file);
    });
  };
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 overflow-hidden">
        <div className="bg-gradient-to-r from-primary-500/10 to-indigo-500/10 px-6 py-4 border-b border-secondary-100">
          <h2 className="text-xl font-bold text-secondary-800">
            Photo Gallery
          </h2>
        </div>
        <div className="md:col-span-2 mt-5 p-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Images *
          </label>

          {/* Image preview grid */}
          {formData.images.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mb-4">
              {formData.images.map((image, index) => (
                <div key={index} className="relative group">
                  <img
                    src={image}
                    alt={`Preview ${index + 1}`}
                    className="h-32 w-full object-cover rounded-md"
                  />
                  <button
                    type="button"
                    onClick={() => removeImage(index)}
                    className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <XMarkIcon className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          )}

          <div
            className={`mt-1 flex justify-center px-6 pt-5 pb-6 border-2 ${
              errors.images ? "border-red-500" : "border-gray-300"
            } border-dashed rounded-md`}
          >
            <div className="space-y-1 text-center">
              <PhotoIcon className="mx-auto h-12 w-12 text-gray-400" />
              <div className="flex text-sm text-gray-600">
                <label
                  htmlFor="file-upload"
                  className="relative cursor-pointer bg-white rounded-md font-medium text-primary-600 hover:text-primary-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-primary-500"
                >
                  <span>Upload files</span>
                  <input
                    id="file-upload"
                    name="file-upload"
                    type="file"
                    className="sr-only"
                    onChange={handleImageUpload}
                    multiple
                    accept="image/*"
                  />
                </label>
                <p className="pl-1">or drag and drop</p>
              </div>
              <p className="text-xs text-gray-500">
                PNG, JPG, GIF up to 10MB (max {validationRules.images.maxCount}{" "}
                images)
              </p>
              {errors.images && (
                <p className="mt-2 text-sm text-red-600">{errors.images}</p>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 overflow-hidden">
        <div className="bg-gradient-to-r from-primary-500/10 to-indigo-500/10 px-6 py-4 border-b border-secondary-100">
          <h2 className="text-xl font-bold text-secondary-800">360° View</h2>
        </div>
        <div className="p-6">
          <div className="relative w-full h-96 rounded-2xl overflow-hidden">
            <div className="absolute inset-0 bg-secondary-100 flex items-center justify-center">
              <svg
                className="h-16 w-16 text-secondary-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M13 10V3L4 14h7v7l9-11h-7z"
                />
              </svg>
            </div>
            <div className="absolute inset-0 bg-gradient-to-r from-primary-500/10 to-indigo-500/10 rounded-2xl shadow-lg">
              <div className="p-4 text-center">
                <h3 className="text-lg font-semibold text-secondary-800 mb-2">
                  360° View Coming Soon
                </h3>
                <p className="text-secondary-500">
                  Interactive 360° car view will be available here
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostMedia;
