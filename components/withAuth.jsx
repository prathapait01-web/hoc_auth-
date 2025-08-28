import React from 'react';
import { useNavigate } from 'react-router-dom';

const withAuth = (WrappedComponent) => {
  return () => {
    const navigate = useNavigate();
    const token = localStorage.getItem('token');

    if (!token) {
      alert('Please login first!');
      navigate('/login');
      return null; // Don't render component
    }

    return <WrappedComponent />; // Render if logged in
  };
};

export default withAuth;
