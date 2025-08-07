import React, { useState } from "react";
import ContactInfoCard from "./ContactInfoCard";
import DescriptionCard from "./DescriptionCard";
import BannersCard from "./BannersCard";
import { useProfile } from "../../context/ProfileContext";

const ProfileTabOverview = ({ partner }) => {
  const { updateProfileData } = useProfile();
  const [isEditingContact, setIsEditingContact] = useState(false);
  const [isEditingDescription, setIsEditingDescription] = useState(false);
  const [contactData, setContactData] = useState(partner.contact);
  const [descriptionData, setDescriptionData] = useState(partner.description);

  const handleEditContact = () => {
    setIsEditingContact(true);
  };

  const handleSaveContact = (updatedContact) => {
    try {
      updateProfileData({
        ...partner,
        contact: updatedContact,
      });
      setContactData(updatedContact);
      setIsEditingContact(false);
    } catch (error) {
      console.error("Failed to update contact:", error);
      // Handle error (e.g., show error toast)
    }
  };

  const handleCancelEditContact = () => {
    setContactData(partner.contact);
    setIsEditingContact(false);
  };

  const handleEditDescription = () => {
    setIsEditingDescription(true);
  };

  const handleSaveDescription = (updatedDescription) => {
    try {
      updateProfileData({
        ...partner,
        description: updatedDescription,
      });
      setDescriptionData(updatedDescription);
      setIsEditingDescription(false);
    } catch (error) {
      console.error("Failed to update description:", error);
      // Handle error (e.g., show error toast)
    }
  };

  const handleCancelEditDescription = () => {
    setDescriptionData(partner.description);
    setIsEditingDescription(false);
  };

  const handleBannerUpload = (type, file) => {
    try {
      // In a real app, you would upload the file to a server here
      console.log(`Uploading ${type} banner:`, file);

      // Simulate upload delay
      new Promise((resolve) => setTimeout(resolve, 1000));

      const bannerUrl = URL.createObjectURL(file);
      const updatedBanners = {
        ...partner.banners,
        [type]: bannerUrl,
      };

      updateProfileData({
        ...partner,
        banners: updatedBanners,
      });

      return bannerUrl;
    } catch (error) {
      console.error("Failed to upload banner:", error);
      throw error; // Re-throw to handle in the BannersCard component
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      <div className="lg:col-span-3">
        <ContactInfoCard
          contact={contactData}
          isEditing={isEditingContact}
          onEdit={handleEditContact}
          onSave={handleSaveContact}
          onCancel={handleCancelEditContact}
        />
      </div>
      <div className="lg:col-span-5">
        <DescriptionCard
          description={descriptionData}
          isEditing={isEditingDescription}
          onEdit={handleEditDescription}
          onSave={handleSaveDescription}
          onCancel={handleCancelEditDescription}
        />
      </div>
      <div className="lg:col-span-4">
        <BannersCard
          banners={partner.banners}
          onUploadBanner={handleBannerUpload}
          isUploading={false} // You can manage this state if needed
        />
      </div>
    </div>
  );
};

export default ProfileTabOverview;
