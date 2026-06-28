import React, { useState } from "react";
import "./UserProfile.css";

function UserProfile() {
  const user = JSON.parse(localStorage.getItem("user")) || {};

  const [image, setImage] = useState(
    localStorage.getItem("profileImage") ||
      "https://ui-avatars.com/api/?name=User&background=4F46E5&color=fff&size=128"
  );

  const handleImage = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onload = () => {
      setImage(reader.result);
      localStorage.setItem("profileImage", reader.result);
    };

    reader.readAsDataURL(file);
  };

  return (
    <div className="user-profile">

      <div className="profile-left">

        <img
          src={image}
          alt="Profile"
          className="profile-image"
        />

        <input
          type="file"
          accept="image/*"
          onChange={handleImage}
        />

      </div>

      <div className="profile-right">

        <h2>{user.fullName || "User"}</h2>

        <p>{user.email}</p>

        <p>🎯 Student</p>

        <p>
          Welcome back to QuizMaster!
        </p>

      </div>

    </div>
  );
}

export default UserProfile;