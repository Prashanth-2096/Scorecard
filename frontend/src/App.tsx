import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from "./pages/Login";
import Admin from "./pages/Admin";
import LandingPage from "./pages/Landingpage";

const App: React.FC= () =>{
    return (
        <Router>
            <Routes>
                <Route path="/" element={<LandingPage />} />
                <Route path="/login" element={<Login/>} />
                <Route path="*" element={<Navigate to="/"/>}/>
                <Route path="/landingpage" element={<LandingPage/>}/>
                <Route path="/admin" element={<Admin/>} />
            </Routes>
        </Router>
    );
}

export default App;
