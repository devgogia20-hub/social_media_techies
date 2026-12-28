import Auth from "./components/Auth"
import Navbar from "./components/Navbar";
import HomePage from "./components/Home";
import Profile from "./components/Profile";
import "./App.css"
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState } from 'react'
function App() {
  const [activePage, setActivePage] = useState("Home");
  const handleCreate = () => {
  alert("Create Post");
};
  return (
    <>
      <Router>
        <Routes>
          <Route exact path="/" element={<Auth />}></Route>
          <Route exact path="/home" element={<><div className="app-layout-home flex-container">
            <Navbar
              activePage={activePage}
              onNavigate={setActivePage}
              onCreate={handleCreate}
            />

            <HomePage onCreate={handleCreate} />
          </div></>}></Route>
          <Route exact path="/profile" element={<><div className="app-layout app-layout-profile">
            <Navbar
              activePage={activePage}
              onNavigate={setActivePage}
              onCreate={handleCreate}
            />

            <Profile/>
          </div></>}></Route>
        </Routes >
      </Router >
    </>
  );
}

export default App;
