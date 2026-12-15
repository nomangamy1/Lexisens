import React from 'react';
import './App.css';
import {BrowserRouter as Router, Routes, Route} from 'react-router-dom';
import Homepage from './pages/homepage';
import AboutUs from './pages/AboutUs';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import Contact from './pages/Contact';
import './styles/Admin.css';
import BlogList from './components/BlogList'; 
import BlogPostDetails from './components/BlogPostDetails';
import Navbar from './components/Navbar';

import {Cloudinary} from '@cloudinary/url-gen';

export const cld = new Cloudinary({
  cloud: {
    cloudName: 'dpho03yqo' 
  }
});

function AppContent() {
  return (
      <Router>
        <Navbar/>
          <Routes>
            <Route path="/admin-login" element={<AdminLogin />} />
            <Route path="/" element={<Homepage />} />
            <Route path="/about" element={<AboutUs />} />
            <Route path="/contact" element={<Contact />} />
            <Route path='/AdminDashboard' element={<AdminDashboard/>}/>
            <Route path='/blogs' element={<BlogList/>}/> 
            <Route path='/blogs/:blogId' element={<BlogPostDetails/>}/> 
          </Routes>
      </Router>
    );
}



function  App() {
  return <AppContent />;
  
}
export default App;