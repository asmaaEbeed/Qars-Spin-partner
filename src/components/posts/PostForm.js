import React, { useState, useCallback } from "react";
import { usePosts } from "../../context/PostsContext";
import {
  XMarkIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from "@heroicons/react/24/outline";
// Add this import at the top with other icon imports
// Validation rules
const validationRules = {
  price: { required: true, min: 0, pattern: /^\d+(\.\d{1,2})?$/ },
  mileage: { required: true, min: 0, pattern: /^\d+$/ },
  ownerMobile: { required: true, pattern: /^[0-9+\s-]+$/ },
  year: { required: true, min: 1900, max: new Date().getFullYear() + 1 },
  images: { required: true, maxCount: 10 },
};

// Helper function to validate a field
const validateField = (name, value, formData) => {
  const rules = validationRules[name];
  if (!rules) return "";

  if (rules.required && !value) return "This field is required";
  if (rules.minLength && value.length < rules.minLength)
    return `Must be at least ${rules.minLength} characters`;
  if (rules.maxLength && value.length > rules.maxLength)
    return `Must be less than ${rules.maxLength} characters`;
  if (rules.min !== undefined && Number(value) < rules.min)
    return `Must be at least ${rules.min}`;
  if (rules.max !== undefined && Number(value) > rules.max)
    return `Cannot exceed ${rules.max}`;
  if (rules.pattern && !rules.pattern.test(value)) return "Invalid format";
  if (name === "images" && value.length === 0)
    return "At least one image is required";
  if (name === "images" && value.length > validationRules.images.maxCount)
    return `Maximum ${validationRules.images.maxCount} images allowed`;
  return "";
};

const PostForm = ({ onClose, post = null }) => {
  const { createPost, updatePost } = usePosts();
  const [formData, setFormData] = useState({
    price: post?.price || "",
    car_name: post?.car_name || "",
    mileage: post?.mileage || "",
    category: post?.category || "",
    ownerMobile: post?.ownerMobile || "",
    description: post?.description || "",
    location: post?.location || "",
    isNegotiable: post?.isNegotiable || false,
    isCertified: post?.isCertified || false,
    features: post?.features || [],
    specifications: post?.specifications || [
      { name: "Engine", value: "" },
      { name: "Transmission", value: "" },
      { name: "Fuel Type", value: "" },
      { name: "Color", value: "" },
    ],
    images: post?.images || [],
    year: post?.year || new Date().getFullYear(),
    status: post?.status || "Draft",
    pinToTop: post?.pinToTop || false,
    Technical_Description_PL: post?.Technical_Description_PL || "",
    Technical_Description_SL: post?.Technical_Description_SL || "",
    Square_Image_URL: post?.Square_Image_URL || "",
    color_exterior: post?.color_exterior || "",
    color_interior: post?.color_interior || "",
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isTranslating, setIsTranslating] = useState(false);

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

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("handleSubmit");

    if (!validateForm()) {
      console.log("invalid");
      return;
    }

    setIsSubmitting(true);
    try {
      if (post) {
        console.log(formData);
        console.log("edit");
        await updatePost(post.id, formData);
      } else {
        console.log("create");
        await createPost(formData);
      }
      onClose();
    } catch (err) {
      console.error("Error saving post:", err);
      setErrors((prev) => ({
        ...prev,
        form: "Failed to save post. Please try again.",
      }));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleBlur = (field) => {
    const error = validateField(field, formData[field], formData);
    setErrors((prev) => ({
      ...prev,
      [field]: error,
    }));
  };

  // Available categories and features
  const categories = [
    { value: "sedan", label: "Sedan" },
    { value: "suv", label: "SUV" },
    { value: "truck", label: "Truck" },
    { value: "van", label: "Van" },
    { value: "convertible", label: "Convertible" },
    { value: "coupe", label: "Coupe" },
    { value: "hatchback", label: "Hatchback" },
  ];

  const handleTranslate = async (
    sourceLang,
    targetLang,
    sourceField,
    targetField
  ) => {
    const textToTranslate = formData[sourceField];
    if (!textToTranslate) return;
  
    setIsTranslating(true);
  
    try {
      const res = await fetch("https://translate.argosopentech.com/translate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          q: textToTranslate,
          source: sourceLang,
          target: targetLang,
        }),
      });
  
      const data = await res.json();
  
      setFormData((prev) => ({
        ...prev,
        [targetField]: data.translatedText,
      }));
    } catch (err) {
      console.error("Translation failed:", err);
      alert("Translation failed. Try again.");
    } finally {
      setIsTranslating(false);
    }
  };
  


  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="bg-white rounded-lg shadow-xl w-full max-w-3xl flex flex-col">
        <form onSubmit={handleSubmit} className="p-6 flex-1 flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-gray-900">
              {post ? "Edit car for sale" : "New Car for sale"}
            </h2>
            <button
              type="button"
              onClick={onClose}
              className="text-gray-400 hover:text-gray-500"
            >
              <XMarkIcon className="h-6 w-6" />
            </button>
          </div>

          {errors.form && (
            <div className="mb-4 p-3 bg-red-50 text-red-700 rounded-md">
              {errors.form}
            </div>
          )}

          <div className="flex-1 overflow-y-auto pr-2 max-h-[90vh] overflow-auto">
            <div className="grid grid-cols-1 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Car Name *
                </label>
                <input
                  type="text"
                  value={formData.car_name}
                  onChange={(e) =>
                    setFormData({ ...formData, car_name: e.target.value })
                  }
                  onBlur={() => handleBlur("car_name")}
                  className={`w-full px-3 py-2 border ${
                    errors.car_name ? "border-red-500" : "border-gray-300"
                  } rounded-md focus:ring-primary-500 focus:border-primary-500`}
                />
                {errors.car_name && (
                  <p className="mt-1 text-sm text-red-600">{errors.car_name}</p>
                )}
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              {/* Category */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Category *
                </label>
                <select
                  value={formData.category}
                  onChange={(e) =>
                    setFormData({ ...formData, category: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
                  required
                >
                  <option value="">Select Category</option>
                  {categories.map((category) => (
                    <option key={category.value} value={category.value}>
                      {category.label}
                    </option>
                  ))}
                </select>
                {errors.category && (
                  <p className="mt-1 text-sm text-red-600">{errors.category}</p>
                )}
              </div>
              {/* Year */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Year
                </label>
                <input
                  type="number"
                  value={formData.year}
                  onChange={(e) =>
                    setFormData({ ...formData, year: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
                />
              </div>

              {/* Asking Price */}
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Asking Price *
                  </label>
                  <div className="mt-1 relative rounded-md shadow-sm">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <span className="text-gray-500 sm:text-sm">$</span>
                    </div>
                    <input
                      type="number"
                      value={formData.price}
                      onChange={(e) =>
                        setFormData({ ...formData, price: e.target.value })
                      }
                      onBlur={() => handleBlur("price")}
                      className={`w-full px-3 py-2 border ${
                        errors.price ? "border-red-500" : "border-gray-300"
                      } rounded-md focus:ring-primary-500 focus:border-primary-500 pl-5`}
                      placeholder="0.00"
                      step="0.01"
                      min="0"
                    />
                  </div>
                  {errors.price && (
                    <p className="mt-1 text-sm text-red-600">{errors.price}</p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Minimum Price *
                  </label>
                  <div className="mt-1 relative rounded-md shadow-sm">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <span className="text-gray-500 sm:text-sm">$</span>
                    </div>
                    <input
                      type="number"
                      value={formData.Minimum_Price}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          Minimum_Price: e.target.value,
                        })
                      }
                      onBlur={() => handleBlur("Minimum_Price")}
                      className={`w-full px-3 py-2 border ${
                        errors.Minimum_Price
                          ? "border-red-500"
                          : "border-gray-300"
                      } rounded-md focus:ring-primary-500 focus:border-primary-500 pl-5`}
                      placeholder="0.00"
                      step="0.01"
                      min="0"
                    />
                  </div>
                  {errors.Minimum_Price && (
                    <p className="mt-1 text-sm text-red-600">
                      {errors.Minimum_Price}
                    </p>
                  )}
                </div>
              </div>

              {/* Mileage */}
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Mileage *
                  </label>
                  <div className="mt-1 relative rounded-md shadow-sm">
                    <input
                      type="number"
                      value={formData.mileage}
                      onChange={(e) =>
                        setFormData({ ...formData, mileage: e.target.value })
                      }
                      onBlur={() => handleBlur("mileage")}
                      className={`w-full px-3 py-2 border ${
                        errors.mileage ? "border-red-500" : "border-gray-300"
                      } rounded-md focus:ring-primary-500 focus:border-primary-500 pr-9`}
                      placeholder="0"
                      min="0"
                    />
                    <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                      <span className="text-gray-500 sm:text-sm">km</span>
                    </div>
                  </div>
                  {errors.mileage && (
                    <p className="mt-1 text-sm text-red-600">
                      {errors.mileage}
                    </p>
                  )}
                </div>
                {/* Warranty */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Warranty *
                  </label>
                  <select
                    value={formData.warranty}
                    onChange={(e) =>
                      setFormData({ ...formData, warranty: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
                    required
                  >
                    <option value="">Select Warranty</option>
                    <option value="true">Yes</option>
                    <option value="false">No</option>
                  </select>
                  {errors.warranty && (
                    <p className="mt-1 text-sm text-red-600">
                      {errors.warranty}
                    </p>
                  )}
                </div>
              </div>

              {/* Exterior Color */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Exterior Color
                </label>
                <div className="flex items-center">
                  <input
                    type="color"
                    value={formData.color_exterior || "#000000"}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        color_exterior: e.target.value,
                      })
                    }
                    className="h-10 w-10 rounded cursor-pointer"
                  />
                  <input
                    type="text"
                    value={formData.color_exterior || ""}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        color_exterior: e.target.value,
                      })
                    }
                    className="ml-2 flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
                    placeholder="#RRGGBB or color name"
                  />
                </div>
              </div>

              {/* Interior Color */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Interior Color
                </label>
                <div className="flex items-center">
                  <input
                    type="color"
                    value={formData.color_interior || "#000000"}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        color_interior: e.target.value,
                      })
                    }
                    className="h-10 w-10 rounded cursor-pointer"
                  />
                  <input
                    type="text"
                    value={formData.color_interior || ""}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        color_interior: e.target.value,
                      })
                    }
                    className="ml-2 flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
                    placeholder="#RRGGBB or color name"
                  />
                </div>
              </div>
            </div>

            {/* Technical Description */}
            <div className="flex my-6 items-end">
              {/* Technical Description (English) */}
              <div className="w-1/2">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Technical Description (English)
                </label>
                <textarea
                  rows={3}
                  value={formData.Technical_Description_PL}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      Technical_Description_PL: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
                  placeholder="Techniczny opis pojazdu po polsku..."
                />
                {errors.Technical_Description_PL && (
                  <p className="mt-1 text-sm text-red-600">
                    {errors.Technical_Description_PL}
                  </p>
                )}
              </div>

              {/* Translate Buttons */}
              <div className="mx-1 mb-2 w-14 flex flex-col gap-3 items-center justify-center h-full">
                <button
                  type="button"
                  onClick={() =>
                    handleTranslate(
                      "en",
                      "ar",
                      "Technical_Description_PL",
                      "Technical_Description_SL"
                    )
                  }
                  disabled={isTranslating}
                  className={`w-full flex items-center justify-center space-x-1.5 px-3 py-2 bg-white border border-gray-200 rounded-lg shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-1 transition-all ${
                    isTranslating ? "opacity-50 cursor-not-allowed" : ""
                  }`}
                  title="Translate to Arabic"
                >
                  <span className="text-sm font-medium text-gray-700">Ar</span>
                  <ChevronRightIcon className="h-4 w-4 text-gray-500" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    handleTranslate(
                      "ar",
                      "en",
                      "Technical_Description_SL",
                      "Technical_Description_PL"
                    )
                  }
                  disabled={isTranslating}
                  className={`w-full flex items-center justify-center space-x-1.5 px-3 py-2 bg-white border border-gray-200 rounded-lg shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-1 transition-all ${
                    isTranslating ? "opacity-50 cursor-not-allowed" : ""
                  }`}
                  title="Translate to English"
                >
                  <ChevronLeftIcon className="h-4 w-4 text-gray-500" />
                  <span className="text-sm font-medium text-gray-700">En</span>
                </button>
              </div>

              {/* Technical Description (Arabic) */}
              <div className="w-1/2">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Technical Description (Arabic)
                </label>
                <textarea
                  rows={3}
                  value={formData.Technical_Description_SL}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      Technical_Description_SL: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
                  placeholder="الوصف الفني ...."
                />
                {errors.Technical_Description_SL && (
                  <p className="mt-1 text-sm text-red-600">
                    {errors.Technical_Description_SL}
                  </p>
                )}
              </div>
            </div>
          </div>

          <div className="mt-6 flex justify-end space-x-3 border-t border-gray-200 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className={`inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white ${
                isSubmitting
                  ? "bg-primary-400 cursor-not-allowed"
                  : "bg-primary-600 hover:bg-primary-700"
              } focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500`}
            >
              {isSubmitting ? (
                <>
                  <svg
                    className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                  {post ? "Updating..." : "Creating..."}
                </>
              ) : (
                <>{post ? "Update" : "Create"} Post</>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PostForm;
