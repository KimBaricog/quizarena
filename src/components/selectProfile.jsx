import "./style/selectprofile.css";
import { useState, useEffecte } from "react";

function selectProfile({ changeImg }) {
  const [selectedProfile, setSelectedProfile] = useState(null);

  const button1 = () => {
    localStorage.setItem("selectedProfile", "profilePic1");
    setSelectedProfile("profilePic1");
    changeImg();
  };
  const button2 = () => {
    localStorage.setItem("selectedProfile", "profilePic2");
    setSelectedProfile("profilePic2");
    changeImg();
  };
  const button3 = () => {
    localStorage.setItem("selectedProfile", "profilePic3");
    setSelectedProfile("profilePic3");
    changeImg();
  };

  const profile = {
    profilePic1:
      "https://res.cloudinary.com/dgwmeeszw/image/upload/v1784872478/p3_f2x3ku.jpg",
    profilePic2:
      "https://res.cloudinary.com/dgwmeeszw/image/upload/v1784872478/p2_dlc7pc.jpg",
    profilePic3:
      "https://res.cloudinary.com/dgwmeeszw/image/upload/v1784872477/p1_u3jozn.jpg",
  };
  return (
    <>
      <div className="selectContainer">
        <button className="profileSelect" onClick={button1}>
          <img src={profile.profilePic1} alt="Profile 1" />
        </button>
        <button className="profileSelect" onClick={button2}>
          <img src={profile.profilePic2} alt="Profile 2" />
        </button>
        <button className="profileSelect" onClick={button3}>
          <img src={profile.profilePic3} alt="Profile 3" />
        </button>
      </div>
    </>
  );
}
export default selectProfile;
