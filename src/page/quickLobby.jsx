import "./style/quicklobby.css";
import quickGameMusic from "../assets/audio/bgm.mp3";
import MouseClick from "../assets/audio/click.mp3";
import wooshclick from "../assets/audio/woshclick.wav";
import VS from "../assets/image/Logo.png";
import { useEffect, useRef, useState } from "react";

function QuickLobby() {
  const audioRef = useRef(null);

  const mouseClickRef = useRef(null);
  const wooshClickRef = useRef(null);

  const [ispictures, setisPicture] = useState(null);
  const [isRandom, setisRandom] = useState(null);

  const [isRunning, setIsRunning] = useState(true);

  const [isBtnstart, setBtnstart] = useState("Ready");

  const [userName, setName] = useState("");
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.play().catch((error) => {
        console.log("Music could not autoplay:", error);
      });
    }
  }, []);

  const Picturess = {
    profilePic1:
      "https://res.cloudinary.com/dgwmeeszw/image/upload/v1784872478/p3_f2x3ku.jpg",

    profilePic2:
      "https://res.cloudinary.com/dgwmeeszw/image/upload/v1784872478/p2_dlc7pc.jpg",

    profilePic3:
      "https://res.cloudinary.com/dgwmeeszw/image/upload/v1784872477/p1_u3jozn.jpg",

    default:
      "https://res.cloudinary.com/dgwmeeszw/image/upload/v1785221083/p4_wuwjqf.jpg",
  };

  useEffect(() => {
    const selectedProfile = localStorage.getItem("selectedProfile");
    const savedUserName = localStorage.getItem("userName");

    setName(savedUserName || "");

    if (selectedProfile === "profilePic1") {
      setisPicture("profilePic1");
    } else if (selectedProfile === "profilePic2") {
      setisPicture("profilePic2");
    } else if (selectedProfile === "profilePic3") {
      setisPicture("profilePic3");
    } else {
      setisPicture("default");
    }
  }, []);

  function startRandomizer() {
    const values = Object.values(Picturess);

    const randomImage = values[Math.floor(Math.random() * values.length)];

    setisRandom(randomImage);
  }

  useEffect(() => {
    if (!isRunning) return;

    let interval;

    const timeout = setTimeout(() => {
      interval = setInterval(startRandomizer, 200);
    }, 300);

    return () => {
      clearTimeout(timeout);
      clearInterval(interval);
    };
  }, [isRunning]);

  function handleReadyStart() {
    if (isBtnstart === "Ready") {
      mouseClickRef.current?.play();

      setIsRunning(false);

      setBtnstart("Start");
    } else if (isBtnstart === "Start") {
      wooshClickRef.current?.play();
      console.log("Game starting!");
    }
  }

  return (
    <>
      <audio ref={audioRef} src={quickGameMusic} loop type="audio/mpeg" />
      <audio ref={mouseClickRef} src={MouseClick} type="audio/mpeg" />
      <audio ref={wooshClickRef} src={wooshclick} type="audio/wav" />
      <div className="quickLobby">
        <div className="players">
          <div className="card player">
            <img src={Picturess[ispictures]} alt="Player 1" />

            <h2>{userName}</h2>
          </div>

          <div className="vs-container">
            <img src={VS} alt="VS" />
          </div>

          <div className="card AI">
            <span
              style={{
                display: isRandom ? "none" : "block",
              }}
            ></span>

            {isRandom && <img src={isRandom} alt="AI" />}
          </div>
        </div>

        <button className="ready-btn" onClick={handleReadyStart}>
          {isBtnstart}
        </button>
      </div>
    </>
  );
}

export default QuickLobby;
