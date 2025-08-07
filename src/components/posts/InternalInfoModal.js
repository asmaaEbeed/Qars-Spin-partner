import { usePosts } from "../../context/PostsContext";
import {
  PhotoIcon,
  XMarkIcon,
  PlusIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from "@heroicons/react/24/outline";
import axios from "axios";
import { useCallback, useState } from "react";
// Add this import at the top with other icon imports
// Validation rules
const validationRules = {
  owner_name: { required: true, min: 0, maxCount: 10 },
  plate_number: { required: true, min: 0, pattern: /^\d+$/ },
  chassis_number: { required: true, min: 0, pattern: /^\d+$/ },
  ownerMobile: { required: true, pattern: /^[0-9+\s-]+$/ },
  internal_remarks: {
    required: false,
    min: 1900,
    max: new Date().getFullYear() + 1,
  },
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
  return "";
};

const InternalInfoModal = ({ onClose, post = null }) => {
  const { createPost, updatePost } = usePosts();
  const [formData, setFormData] = useState({
    owner_name: post?.owner_name || "",
    plate_number: post?.plate_number || "",
    chassis_number: post?.chassis_number || "",
    ownerMobile: post?.ownerMobile || "",
    internal_remarks: post?.internal_remarks || "",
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
  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="bg-white rounded-lg shadow-xl w-full max-w-3xl max-h-[90vh] flex flex-col overflow-auto">
        <form onSubmit={handleSubmit} className="p-6 flex-1 flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-gray-900">
              Edit Internal Info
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
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Owner Name *
              </label>
              <div className="mt-1 relative rounded-md shadow-sm">
                <input
                  type="text"
                  value={formData.owner_name}
                  onChange={(e) =>
                    setFormData({ ...formData, owner_name: e.target.value })
                  }
                  onBlur={() => handleBlur("owner_name")}
                  className={`w-full px-3 py-2 border ${
                    errors.owner_name ? "border-red-500" : "border-gray-300"
                  } rounded-md focus:ring-primary-500 focus:border-primary-500 pl-5`}
                  placeholder="Owner Name"
                  step="0.01"
                  min="0"
                />
              </div>
              {errors.owner_name && (
                <p className="mt-1 text-sm text-red-600">{errors.owner_name}</p>
              )}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Owner Mobile *
              </label>
              <div className="mt-1 relative rounded-md shadow-sm">
                <input
                  type="tel"
                  value={formData.ownerMobile}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      ownerMobile: e.target.value,
                    })
                  }
                  onBlur={() => handleBlur("ownerMobile")}
                  className={`w-full px-3 py-2 border ${
                    errors.ownerMobile ? "border-red-500" : "border-gray-300"
                  } rounded-md focus:ring-primary-500 focus:border-primary-500 pl-5`}
                  placeholder="Owner Mobile"
                />
              </div>
              {errors.ownerMobile && (
                <p className="mt-1 text-sm text-red-600">
                  {errors.ownerMobile}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Plate Number *
              </label>
              <div className="mt-1 relative rounded-md shadow-sm">
                <input
                  type="text"
                  value={formData.plate_number}
                  onChange={(e) =>
                    setFormData({ ...formData, plate_number: e.target.value })
                  }
                  onBlur={() => handleBlur("plate_number")}
                  className={`w-full px-3 py-2 border ${
                    errors.plate_number ? "border-red-500" : "border-gray-300"
                  } rounded-md focus:ring-primary-500 focus:border-primary-500 pl-5`}
                  placeholder="Plate Number"
                />
              </div>
              {errors.plate_number && (
                <p className="mt-1 text-sm text-red-600">
                  {errors.plate_number}
                </p>
              )}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Chassis Number *
              </label>
              <div className="mt-1 relative rounded-md shadow-sm">
                <input
                  type="tel"
                  value={formData.chassis_number}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      chassis_number: e.target.value,
                    })
                  }
                  onBlur={() => handleBlur("chassis_number")}
                  className={`w-full px-3 py-2 border ${
                    errors.chassis_number ? "border-red-500" : "border-gray-300"
                  } rounded-md focus:ring-primary-500 focus:border-primary-500 pl-5`}
                  placeholder="Chassis Number"
                />
              </div>
              {errors.chassis_number && (
                <p className="mt-1 text-sm text-red-600">
                  {errors.chassis_number}
                </p>
              )}
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Interanl Remarks:
            </label>
            <div className="mt-1 relative rounded-md shadow-sm">
              <textarea
                value={formData.internal_remarks}
                onChange={(e) =>
                  setFormData({ ...formData, internal_remarks: e.target.value })
                }
                onBlur={() => handleBlur("internal_remarks")}
                className={`w-full px-3 py-2 border ${
                  errors.internal_remarks ? "border-red-500" : "border-gray-300"
                } rounded-md focus:ring-primary-500 focus:border-primary-500 pl-5`}
                placeholder="Internal Remarks"
              />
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
                <>Update</>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default InternalInfoModal;
