import React, { useState, useRef } from "react";
import { FaUserCircle, FaCamera } from "react-icons/fa";
import "./ProfilePicture.css";

const ProfilePicture = ({
  size = "medium",
  editable = false,
  currentUser,
  onUpdate,
}) => {
  const [previewUrl, setPreviewUrl] = useState(
    localStorage.getItem(`profilePicture_${currentUser?.id}`) || ""
  );
  const fileInputRef = useRef(null);

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = () => {
        const imageUrl = reader.result;
        setPreviewUrl(imageUrl);
        localStorage.setItem(`profilePicture_${currentUser?.id}`, imageUrl);
        if (onUpdate) {
          onUpdate(imageUrl);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleEditClick = () => {
    fileInputRef.current?.click();
  };

  const sizeClasses = {
    small: "w-8 h-8",
    medium: "w-12 h-12",
    large: "w-24 h-24",
  };

  return (
    <div className={`profile-picture ${size}`}>
      {previewUrl ? (
        <img src={previewUrl} alt="Profile" className="profile-image" />
      ) : (
        <FaUserCircle className="default-icon" />
      )}

      {editable && (
        <>
          <button
            className="edit-button"
            onClick={handleEditClick}
            title="Change profile picture"
          >
            <FaCamera />
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden-input"
            onChange={handleFileSelect}
          />
        </>
      )}
    </div>
  );
};

export default ProfilePicture;
