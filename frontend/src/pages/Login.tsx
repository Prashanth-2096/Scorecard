import React, { useState } from 'react';
import './Login.css';
import logo from '../assets/musigma_logo_white.svg';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [touched, setTouched] = useState({ email: false, password: false });

  const navigate = useNavigate();

  const dummyEmail = 'test@domain.com';
  const dummyPassword = 'password123';

  const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (email === dummyEmail && password === dummyPassword) {
      navigate('/landingpage');
    } else {
      alert('Invalid email or password');
    }
  };

  const togglePasswordVisibility = () => {
    setPasswordVisible(prev => !prev);
  };


  const isEmailInvalid = touched.email && !/\S+@\S+\.\S+/.test(email);
  const isPasswordInvalid = touched.password && password.trim() === '';

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleLogin} noValidate>
        <div className="header">
          <img src={logo} alt="logo" />
          <h2>Trainee Score Card Login</h2>
        </div>

        <label htmlFor="email">Email</label>
        <input
          type="email"
          id="email"
          name="email"
          placeholder="Enter your email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          onBlur={() => setTouched(prev => ({ ...prev, email: true }))}
          required
        />
        {isEmailInvalid && <div className="error">Please enter a valid email.</div>}

        <label htmlFor="password">Password</label>
        <div className="password-wrapper">
          <input
            type={passwordVisible ? 'text' : 'password'}
            id="password"
            name="password"
            placeholder="Enter your password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            onBlur={() => setTouched(prev => ({ ...prev, password: true }))}
            required
          />
          <span className="eye-icon" onClick={togglePasswordVisibility}>
            <i className={passwordVisible ? 'fas fa-eye-slash' : 'fas fa-eye'}></i>
          </span>
        </div>
        {isPasswordInvalid && <div className="error">Password is required.</div>}

        <button type="submit" disabled={isEmailInvalid || isPasswordInvalid}>
          Login
        </button>

      </form>
    </div>
  );
};
