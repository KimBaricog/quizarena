import "./style/editprofile.css";
import { useState, useEffect } from "react";
import SelectImg from "./selectProfile.jsx";

function EditProfile({ closeEdit }) {
  const [name, setName] = useState("");
  const [ispicture, setPicture] = useState(null);

  const handleConfirm = () => {
    localStorage.setItem("userName", name);
    closeEdit();
  };

  useEffect(() => {
    setName(localStorage.getItem("userName"));
  }, []);

  useEffect(() => {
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
  }, [ispicture]);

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

  return (
    <>
      <div className="editContainer">
        <h2>Edit Profile</h2>
        <div className="mainContainer">
          <div className="top">
            <div className="circle">
              <img src={Pictures[ispicture]} alt="Profile" />
            </div>
            <input
              type="text"
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div className="mid">
            <SelectImg changeImg={setPicture} />
          </div>

          <div className="buttom">
            <button id="confirmButton" onClick={handleConfirm}>
              Confirm
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
export default EditProfile;
