// src/pages/ShowRoom.js
import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { usePosts } from "../context/PostsContext";
import VehicleForm from "../components/showroom/VehicleForm";
import VehicleList from "../components/showroom/VehicleList";
import MainLayout from "../components/layout/MainLayout";

const ShowRoom = () => {
  const { postKind } = useParams();
  const navigate = useNavigate();
  const { createVehiclePost, POST_KINDS } = usePosts();
  const [showForm, setShowForm] = useState(false);

  const handleSubmit = async (formData) => {
    try {
      await createVehiclePost({
        ...formData,
        postKind,
        type: "vehicle", // To distinguish from other post types
      });
      setShowForm(false);
    } catch (error) {
      console.error("Failed to create vehicle post:", error);
    }
  };

  const getTitle = () => {
    switch (postKind) {
      case POST_KINDS.CAR_FOR_SALE:
        return "Cars for Sale";
      case POST_KINDS.CAR_FOR_RENT:
        return "Cars for Rent";
      case POST_KINDS.BIKE_FOR_SALE:
        return "Bikes for Sale";
      case POST_KINDS.CARAVAN_FOR_SALE:
        return "Caravans for Sale";
      case POST_KINDS.CARAVAN_FOR_RENT:
        return "Caravans for Rent";
      default:
        return "Showroom";
    }
  };

  return (
    <MainLayout>
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">{getTitle()}</h1>
          <button
            onClick={() => setShowForm(!showForm)}
            className="bg-primary text-white px-4 py-2 rounded hover:bg-primary-dark"
          >
            {showForm ? "Cancel" : "Add New Vehicle"}
          </button>
        </div>

        {showForm && (
          <div className="bg-white p-6 rounded-lg shadow-md mb-8">
            <h2 className="text-xl font-semibold mb-4">Add New Vehicle</h2>
            <VehicleForm postKind={postKind} onSubmit={handleSubmit} />
          </div>
        )}

        <VehicleList postKind={postKind} />
      </div>
    </MainLayout>
  );
};

export default ShowRoom;
