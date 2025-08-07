import React, { createContext, useContext, useState, useEffect } from "react";
import Car01 from "../assets/images/car-01.jpg"
import Car02 from "../assets/images/car-02.jpg"
import Car03 from "../assets/images/car-03.jpg"
import Car04 from "../assets/images/car-04.jpeg"
import Car05 from "../assets/images/car-05.jpg"
// Post kind constants
const POST_KINDS = {
  VEHICLE: "vehicle",
  CAR_FOR_SALE: "CarForSale",
  CAR_FOR_RENT: "CarForRent",
  BIKE_FOR_SALE: "BikeForSale",
  CARAVAN_FOR_SALE: "CaravanForSale",
  CARAVAN_FOR_RENT: "CaravanForRent",
};

// Vehicle specifications
const VEHICLE_SPECS = {
  [POST_KINDS.CAR_FOR_SALE]: [
    { name: "make", label: "Make", type: "text", required: true },
    { name: "model", label: "Model", type: "text", required: true },
    { name: "year", label: "Year", type: "number", required: true },
    { name: "mileage", label: "Mileage (km)", type: "number" },
    {
      name: "transmission",
      label: "Transmission",
      type: "select",
      options: ["Automatic", "Manual", "Semi-Automatic"],
      required: true,
    },
    {
      name: "fuelType",
      label: "Fuel Type",
      type: "select",
      options: ["Petrol", "Diesel", "Electric", "Hybrid"],
      required: true,
    },
  ],
  [POST_KINDS.BIKE_FOR_SALE]: [
    { name: "make", label: "Make", type: "text", required: true },
    { name: "model", label: "Model", type: "text", required: true },
    { name: "year", label: "Year", type: "number", required: true },
    { name: "mileage", label: "Mileage (km)", type: "number" },
    { name: "engineSize", label: "Engine Size (cc)", type: "number" },
  ],
  // Add more vehicle types as needed
};

const PostsContext = createContext(null);

export function PostsProvider({ children }) {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [selectedPost, setSelectedPost] = useState(null);
  const [filters, setFilters] = useState({
    searchBy: "ownerMobile",
    searchTerm: "",
    category: "",
    status: "",
    sortBy: "newest",
    year: "",
    pinToTop: false,
  });
  const [postLogs, setPostLogs] = useState([]);
  const [notifications, setNotifications] = useState([]);

  const generatePostCode = () => {
    const chars = "23456789ABCDEFGHJKMNPQRSTUVWXYZ";
    return Array(6)
      .fill(null)
      .map(() => chars[Math.floor(Math.random() * chars.length)])
      .join("");
  };

  const handlePostOperation = async (operation, postId, data = {}) => {
    setLoading(true);
    setError("");
    try {
      const timestamp = new Date().toISOString();
      const operationData = {
        status: "Draft",
        pinToTop: false,
        tag: "No Tag",
        source: "Partner",
        createdBy: "admin",
        createdAt: timestamp,
        expirationDate: new Date(
          Date.now() + 30 * 24 * 60 * 60 * 1000
        ).toISOString(),
        ...data,
      };

      switch (operation) {
        case "create": {
          const post = {
            id: Date.now(),
            code: generatePostCode(),
            ...operationData,
          };
          setPosts((prev) => [...prev, post]);
          break;
        }
        case "update": {
          const updatedPost = posts.find((p) => p.id === postId);
          const newStatus = data.status || updatedPost.status;

          // If FormData is provided, handle file upload
          if (data instanceof FormData) {
            const file = data.get("cover");
            console.log(file)
            if (file) {
              // In a real implementation, you would upload the file to your server here
              // For now, we'll just update the post with a mock URL
              const mockImageUrl = `https://qars-spin.s3.eu-central-1.amazonaws.com/${file.name}`;
              setPosts(
                posts.map((post) =>
                  post.id === postId
                    ? {
                        ...post,
                        ...operationData,
                        Square_Image_URL: mockImageUrl,
                        images: [mockImageUrl, ...post.images],
                      }
                    : post
                )
              );
            }
          } else {
            setPosts(
              posts.map((post) =>
                post.id === postId ? { ...post, ...operationData } : post
              )
            );
          }
          break;
        }
        case "delete": {
          setPosts(posts.filter((post) => post.id !== postId));
          break;
        }
        default:
          throw new Error("Invalid operation");
      }

      // Add to post logs
      setPostLogs((prev) => [
        ...prev,
        {
          postId: operation === "create" ? Date.now() : postId,
          status: operationData.status,
          changedBy: operationData.createdBy,
          changedAt: timestamp,
          reason: `${
            operation.charAt(0).toUpperCase() + operation.slice(1)
          } post`,
          remarks: operation === "update" ? Object.keys(data).join(", ") : "",
        },
      ]);

      // Add notification
      setNotifications((prev) => [
        ...prev,
        {
          type: "success",
          message: `${
            operation.charAt(0).toUpperCase() + operation.slice(1)
          }d post successfully!`,
          timestamp,
        },
      ]);

      return operation === "create"
        ? { ...operationData, id: Date.now() }
        : operationData;
    } catch (err) {
      setError(`Failed to ${operation} post`);
      setNotifications((prev) => [
        ...prev,
        {
          type: "error",
          message: err.message,
          timestamp: new Date().toISOString(),
        },
      ]);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const fetchPosts = async () => {
    setLoading(true);
    setError("");
    try {
      // TODO: Replace with actual API call
      const mockPosts = [
        {
          id: 1,
          code: "A1B2C3",
          Car_Name_PL: "2022 BMW M3 Competition",
          Car_Name_SL: "2022 بي ام دبليو M3 كومبيتيشن",
          car_name: "BMW M3 Competition",
          title: "2022 BMW M3 Competition",
          price: 75000,
          Minimum_Price: 69000,
          mileage: 15000,
          category: "Sports Cars",
          status: "Approved",
          Post_Status: "Active",
          ownerMobile: "0501234567",
          images: [
            Car01,
            Car02,
          ],
          Square_Image_URL:
            Car01,
          pinToTop: false,
          tag: "New",
          source: "Partner",
          createdBy: "admin",
          createdAt: new Date(
            Date.now() - 2 * 24 * 60 * 60 * 1000
          ).toISOString(),
          year: "2023",
          expirationDate: new Date(
            Date.now() + 30 * 24 * 60 * 60 * 1000
          ).toISOString(),
          Technical_Description_PL:
            "Powerful 3.0L inline-6 engine, 8-speed automatic transmission, xDrive all-wheel drive",
          Technical_Description_SL:
            "محرك قوي بسعة 3.0 لتر، ناقل حركة أوتوماتيكي بـ8 سرعات، دفع رباعي xDrive",
          specs: [
            { Name: "Engine", Value: "3.0L Inline-6" },
            { Name: "Transmission", Value: "8-speed Automatic" },
            { Name: "Drive Type", Value: "xDrive AWD" },
            { Name: "Fuel Type", Value: "Petrol" },
            { Name: "Seating Capacity", Value: "4" },
            { Name: "Doors", Value: "4" },
          ],
          color_interior: "#478c7b",
          color_exterior: "#545454",
          warranty: true,
          owner_name: "Owner 1",
          plate_number: "325645",
          chassis_number: "123456789",
          internal_remarks: "Internal Remarks details description",
        },
        {
          id: 2,
          code: "D4E5F6",
          Car_Name_PL: "2023 Mercedes-Benz C-Class",
          Car_Name_SL: "2023 مرسيدس C-كلاس",
          car_name: "BMW M3 Competition",
          title: "2023 Mercedes-Benz C-Class",
          price: 65000,
          Minimum_Price: 62000,
          mileage: 8000,
          category: "Sedans",
          status: "Pending",
          Post_Status: "Pending",
          ownerMobile: "0507654321",
          images: [
            Car03,
            Car04,
          ],
          Square_Image_URL:
            Car03,
          pinToTop: false,
          tag: "Inspected",
          source: "Partner",
          createdBy: "admin",
          createdAt: new Date(
            Date.now() - 10 * 24 * 60 * 60 * 1000
          ).toISOString(),
          year: "2024",
          expirationDate: new Date(
            Date.now() + 30 * 24 * 60 * 60 * 1000
          ).toISOString(),
          Technical_Description_PL:
            "2.0L turbocharged engine, 9-speed automatic transmission, rear-wheel drive",
          Technical_Description_SL:
            "محرك تيربو بسعة 2.0 لتر، ناقل حركة أوتوماتيكي بـ9 سرعات، دفع خلفي",
          specs: [
            { Name: "Engine", Value: "2.0L Turbo" },
            { Name: "Transmission", Value: "9-speed Automatic" },
            { Name: "Drive Type", Value: "RWD" },
            { Name: "Fuel Type", Value: "Petrol" },
            { Name: "Seating Capacity", Value: "5" },
            { Name: "Doors", Value: "4" },
          ],
          color_interior: "#c48822",
          color_exterior: "#545454",
          warranty: true,
          owner_name: "owner 2",
          plate_number: "325645",
          chassis_number: "123456789",
          internal_remarks: "Internal Remarks details description",
        },
        {
          id: 3,
          code: "G7H8I9",
          Car_Name_PL: "2024 Audi R8",
          Car_Name_SL: "2024 أودي R8",
          car_name: "BMW M3 Competition",
          title: "2024 Audi R8",
          price: 120000,
          Minimum_Price: 115000,
          mileage: 2000,
          category: "Sports Cars",
          status: "Approved",
          Post_Status: "Sold",
          ownerMobile: "0509876543",
          images: [
            Car04,
            Car05,
          ],
          Square_Image_URL:
            Car04,
          pinToTop: true,
          tag: "Sold",
          source: "Partner",
          createdBy: "admin",
          createdAt: new Date(
            Date.now() - 15 * 24 * 60 * 60 * 1000
          ).toISOString(),
          year: "2025",
          expirationDate: new Date(
            Date.now() + 30 * 24 * 60 * 60 * 1000
          ).toISOString(),
          Technical_Description_PL:
            "5.2L V10 engine, 7-speed S-Tronic transmission, quattro all-wheel drive",
          Technical_Description_SL:
            "محرك V10 بسعة 5.2 لتر، ناقل حركة S-Tronic بـ7 سرعات، دفع رباعي quattro",
          specs: [
            { Name: "Engine", Value: "5.2L V10" },
            { Name: "Transmission", Value: "7-speed S-Tronic" },
            { Name: "Drive Type", Value: "quattro AWD" },
            { Name: "Fuel Type", Value: "Petrol" },
            { Name: "Seating Capacity", Value: "2" },
            { Name: "Doors", Value: "2" },
          ],
          color_interior: "#008f0",
          color_exterior: "#545454",
          warranty: false,
          owner_name: "owner 3",
          plate_number: "325645",
          chassis_number: "123456789",
          internal_remarks: "Internal Remarks details description",
        },
      ];
      setPosts(mockPosts);
    } catch (err) {
      setError("Failed to fetch posts");
    } finally {
      setLoading(false);
    }
  };

  const deletePost = async (postId) => {
    setLoading(true);
    setError("");
    try {
      setPosts(posts.filter((post) => post.id !== postId));
    } catch (err) {
      setError("Failed to delete post");
      setNotifications((prev) => [
        ...prev,
        {
          type: "error",
          message: err.message,
          timestamp: new Date().toISOString(),
        },
      ]);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const createVehiclePost = async (postData) => {
    try {
      setLoading(true);
      setError("");
      const timestamp = new Date().toISOString();
      // In a real app, this would be an API call
      const newPost = {
        id: Date.now().toString(),
        code: generatePostCode(),
        type: POST_KINDS.VEHICLE,
        status: "draft",
        createdBy: "currentUser", // Replace with actual user
        createdAt: timestamp,
        updatedAt: timestamp,
        ...postData,
        specs: postData.specs || {},
      };

      setPosts((prev) => [...prev, newPost]);
      return newPost;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Add a function to update a vehicle post
  const updateVehiclePost = async (id, updates) => {
    try {
      setLoading(true);
      setError("");

      // In a real app, this would be an API call
      setPosts((prev) =>
        prev.map((post) =>
          post.id === id
            ? {
                ...post,
                ...updates,
                updatedAt: new Date().toISOString(),
                specs: { ...post.specs, ...(updates.specs || {}) },
              }
            : post
        )
      );

      return true;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };
  const postKinds = {
    CAR_FOR_SALE: "CarForSale",
    CAR_FOR_RENT: "CarForRent",
    BIKE_FOR_SALE: "BikeForSale",
    CARAVAN_FOR_SALE: "CaravanForSale",
    CARAVAN_FOR_RENT: "CaravanForRent",
  };
  const vehicleSpecs = {
    CarForSale: [
      { name: "make", label: "Make", type: "text", required: true },
      { name: "model", label: "Model", type: "text", required: true },
      { name: "year", label: "Year", type: "number", required: true },
      { name: "mileage", label: "Mileage (km)", type: "number" },
      {
        name: "transmission",
        label: "Transmission",
        type: "select",
        options: ["Automatic", "Manual", "Semi-Automatic"],
        required: true,
      },
      // ... more fields
    ],
    BikeForSale: [
      { name: "make", label: "Make", type: "text", required: true },
      { name: "model", label: "Model", type: "text", required: true },
      { name: "year", label: "Year", type: "number", required: true },
      { name: "mileage", label: "Mileage (km)", type: "number" },
      { name: "engineSize", label: "Engine Size (cc)", type: "number" },
      // ... more bike-specific fields
    ],
    // ... other vehicle types
  };
  const value = {
    posts,
    loading,
    error,
    selectedPost,
    setSelectedPost,
    filters,
    setFilters,
    postLogs,
    notifications,
    fetchPosts,
    createPost: (data) => handlePostOperation("create", null, data),
    updatePost: (postId, data) => handlePostOperation("update", postId, data),
    deletePost: (postId) => handlePostOperation("delete", postId),
    // Add the new functions and constants
    POST_KINDS,
    VEHICLE_SPECS,
    createVehiclePost,
    updateVehiclePost,
    // Helper function to get posts by kind
    getPostsByKind: (kind) =>
      posts.filter(
        (post) =>
          post.type === POST_KINDS.VEHICLE && (!kind || post.postKind === kind)
      ),
  };

  return (
    <PostsContext.Provider value={value}>{children}</PostsContext.Provider>
  );
}

export function usePosts() {
  const context = useContext(PostsContext);
  if (!context) {
    throw new Error('usePosts must be used within a PostsProvider');
  }
  return context;
}

// Export the constants for direct import
export { POST_KINDS, VEHICLE_SPECS };
