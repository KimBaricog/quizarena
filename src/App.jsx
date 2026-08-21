import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import SideBar from "./page/sideBar.jsx";
import MainLobby from "./page/mainLobby.jsx";
import QuickLobby from "./page/quickLobby.jsx";
import Profile from "./page/profile.jsx";
import QuickPlay from "./components/QuickPlay.jsx";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <div className="main">
              <SideBar />
              <MainLobby />
            </div>
          }
        />
        <Route path="/quickLobby" element={<QuickLobby />} />

        <Route
          path="/profile"
          element={
            <div class="main">
              <SideBar />
              <Profile />
            </div>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
