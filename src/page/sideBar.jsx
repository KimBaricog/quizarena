import "./style/sidebar.css";
import House from "../components/house.jsx";
import Person from "../components/person.jsx";
import Logo from "../assets/image/Logo.png";
import { useNavigate } from "react-router-dom";
function sideBar() {
  const navigate = useNavigate();

  const navigateHome = () => {
    navigate("/");
  };

  const profile = () => {
    navigate("/profile");
  };
  return (
    <div className="sideBar">
      <div className="img">
        <img src={Logo} alt="Logo" />
      </div>

      <div className="nav">
        <button onClick={navigateHome}>
          <House /> Lobby
        </button>

        <button onClick={profile}>
          <Person />
          Profile
        </button>
      </div>
    </div>
  );
}
export default sideBar;
