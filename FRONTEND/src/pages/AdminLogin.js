import React, { useState } from 'react';
import axiosInstance from './../axiosConfig';
import { useNavigate } from 'react-router-dom';
import './AdminLogin.css'
import { useTheme } from '../components/ThemeContext'; 

function AdminLogin() {
    const [email,setEmail] =useState('');
    const [password, setPassword]= useState('');
    const [error,setError] = useState('');
    const { isNightMode } = useTheme();
    const navigate = useNavigate();
    const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null); 
    try {
      const response = await axiosInstance.post('/signin', { 
        email: email,  
        password: password
      });

      const data = response.data; 

      if (response.status === 200 && data.token) {
        localStorage.setItem('adminToken', data.token); 
        alert('Login successful, redirecting to the admin dashboard...');
        navigate('/AdminDashboard');
      } else {
        setError(data.message || 'Login failed: No token received.');
      }
    } catch (err) {
      console.error("Login Error:", err);
      console.error("Login Error Response Data:", err.response ? err.response.data : 'No response data from server');

      let errorMessage = 'An unexpected error occurred.';
      if (err.response) {
        errorMessage = err.response.data.message || err.response.data || err.response.statusText;
      } else if (err.request) {
        errorMessage = 'No response from server. Please check your network connection or server status.';
      } else {
        errorMessage = err.message;
      }
      setError(`Login Failed: ${errorMessage}`);
    }
  };
    return (
        <div className="admin-login">
            <h2>Admin Login</h2>
            <form onSubmit={handleSubmit}>
            <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
            />
            <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
            />
            <button type="submit">Sign In</button>
            {error && <p className="error">{error}</p>}
            </form>
        </div>
    );
}

export default AdminLogin;
