import "./style/profile.css";
import EditButton from "../components/editName.jsx";
import EditContainer from "../components/editProfile.jsx";
import { useState, useEffect } from "react";

function Profile() {
  const [isEditing, setIsEditing] = useState(false);
  const [userName, setName] = useState("");
  const [ispicture, setPicture] = useState(null);

  const Pictures = {
    profilePic1:
      "https://res.cloudinary.com/dgwmeeszw/image/upload/v1784872478/p3_f2x3ku.jpg",
    profilePic2:
      "https://res.cloudinary.com/dgwmeeszw/image/upload/v1784872478/p2_dlc7pc.jpg",
    profilePic3:
      "https://res.cloudinary.com/dgwmeeszw/image/upload/v1784872477/p1_u3jozn.jpg",
    default:
      "https://res.cloudinary.com/dgwmeeszw/image/upload/v1785221083/p4_wuwjqf.jpg",
  };

  const handleEditClick = () => {
    setIsEditing(!isEditing);
  };

  useEffect(() => {
    setName(localStorage.getItem("userName"));

    setPicture(localStorage.getItem("selectedProfile"));

    if (localStorage.getItem("selectedProfile") === "profilePic1") {
      setPicture("profilePic1");
    } else if (localStorage.getItem("selectedProfile") === "profilePic2") {
      setPicture("profilePic2");
    } else if (localStorage.getItem("selectedProfile") === "profilePic3") {
      setPicture("profilePic3");
    } else if (!localStorage.getItem("selectedProfile")) {
      setPicture("default");
    }
  }, [handleEditClick]);

  return (
    <div className="profile">
      <div className="top">
        <div className="circle">
          <img src={Pictures[ispicture]} alt="Profile" />
        </div>
        <div className="nameContainer">
          <h2>{userName}</h2>
          <button onClick={handleEditClick}>
            <EditButton />
          </button>
        </div>
      </div>
      <div className="edit" style={{ display: isEditing ? "block" : "none" }}>
        <EditContainer closeEdit={() => handleEditClick()} />
      </div>
    </div>
  );
}
export default Profile;
