import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './Navbar.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUser } from '@fortawesome/free-solid-svg-icons';
import { jwtDecode } from 'jwt-decode';
import logo from '../assets/musigma_logo_white.svg';

export default function Navbar() {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const location = useLocation();
  // const adminEmails = ['admin1@example.com', 'admin2@example.com'];
  let userEmail = 'abcd@gmail.com';
  let isAdmin = false;
  const isAdminView = location.pathname === '/admin';

  type DecodedToken = {
    email: string;
    is_admin: boolean;
    exp?: number;
  };

  const token = localStorage.getItem('token');

  if (token) {
    try {
      const decoded = jwtDecode<DecodedToken>(token);
      userEmail = decoded.email;
      isAdmin = decoded.is_admin;
    } catch (err) {
      console.error('Invalid token:', err);
    }
  }

  const navigate = useNavigate();
  const toggleDropdown = () => {
    setDropdownOpen(!dropdownOpen);
  };

  const closeDropdown = () => {
    setTimeout(() => {
      setDropdownOpen(false);
    }, 150);
  };

  const goToLogin = () => {
    navigate('/login');
  };

  const logout = () => {
    if(true){
      navigate('/login');
    }
  };

  const toggleAdminView = () => {
    if (isAdminView) {
      navigate('/landingpage');
    } else {
      navigate('/admin');
    }
  };

  return (
    <header className="navbar">
      <div className="logo">
        <img src={logo} alt="Mu Sigma Logo" />
      </div>
      <div className="navheader">
        <h3>2025 Trainee Performance Scorecard</h3>
      </div>
      {isAdmin && (
        <div className="add-btn-wrapper">
          <button className="add-data-btn" onClick={toggleAdminView}>
            {isAdminView ? 'Scorecard' : 'Add Data'}
          </button>
        </div>
      )}
      <div
        className="profile-wrapper"
        onClick={toggleDropdown}
        onBlur={closeDropdown}
        tabIndex={0}
      >
        <div className="profile">
          <FontAwesomeIcon icon={faUser} />
        </div>

        {dropdownOpen && (
          <div className="dropdown">
            <p className="email">{userEmail}</p>
            {/* <button className="admin-btn" onClick={goToLogin} type="button">
              Admin login
            </button> */}
            <button className="logout-btn" onClick={logout}>
              Logout
            </button>
          </div>
        )}
      </div>
    </header>
  );
}