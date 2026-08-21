import "./style/mainLobby.css";
import { useNavigate } from "react-router-dom";
import CreateRoom from "../components/createRoom.jsx";
import QuickPlay from "../components/QuickPlay.jsx";
import HowToPlay from "../components/howtoplay.jsx";
import MouseClick from "../assets/audio/click.mp3";
import { useRef } from "react";

const Aiimage =
  "https://res.cloudinary.com/dgwmeeszw/image/upload/v1787303891/ChatGPT_Image_Aug_21_2026_04_51_15_PM_ex7roe.png";

function mainLobby() {
  const navigate = useNavigate();
  const audioRef = useRef(null);

  const handleCreateRoom = () => {
    audioRef.current.play();

    setTimeout(() => {
      navigate("/quickLobby");
    }, 150);
  };

  return (
    <>
      <audio ref={audioRef} src={MouseClick} type="audio/mpeg" />
      <div className="mainLobby">
        <div className="Create">
          <button id="createRoom">
            <CreateRoom />
            <h2>Create Room</h2>
            <p>
              Create Room and <br></br>invite your friends
            </p>
          </button>
          <button id="QuickPlay" onClick={handleCreateRoom}>
            <div className="img">
              <img src={Aiimage}></img>
            </div>

            <h2>VS AI</h2>
            <p>Test your knowledge against the AI!</p>
          </button>
        </div>
        <HowToPlay />
      </div>
    </>
  );
}
export default mainLobby;
