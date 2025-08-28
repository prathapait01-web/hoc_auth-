import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token'); // remove JWT
    alert('Logged out!');
    navigate('/login');
  };

  const isLoggedIn = !!localStorage.getItem('token');

  return (
    <nav style={styles.nav}>
      <div style={styles.logo}>App</div>
      <div style={styles.links}>
        <Link style={styles.link} to="/">Register</Link>
        <Link style={styles.link} to="/login">Login</Link>
        <Link style={styles.link} to="/dashboard">Dashboard</Link>
        {isLoggedIn && (
          <button style={styles.button} onClick={handleLogout}>
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    padding: '15px 30px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#6B73FF',
    color: '#fff',
    boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
  },
  logo: {
    fontSize: '22px',
    fontWeight: 'bold',
  },
  links: {
    display: 'flex',
    gap: '20px',
    alignItems: 'center',
  },
  link: {
    textDecoration: 'none',
    color: '#fff',
    fontWeight: '500',
    transition: '0.3s',
  },
  button: {
    padding: '6px 12px',
    borderRadius: '6px',
    border: 'none',
    backgroundColor: '#FF758C',
    color: '#fff',
    cursor: 'pointer',
    fontWeight: '500',
    transition: '0.3s',
  },
};
