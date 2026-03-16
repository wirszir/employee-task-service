import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, token, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/login');
  }

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <Link to={token ? '/tasks' : '/login'} className="brand">
          <span className="brand-dot"></span>
          <span>Task Service</span>
        </Link>

        <div className="nav-links">
          {token ? (
            <>
              <span className="user-badge">{user?.name || 'Пользователь'}</span>
              <Link to="/tasks" className="nav-link">Мои задачи</Link>
              <button className="logout-btn" onClick={handleLogout}>Выйти</button>
            </>
          ) : (
            <>
              <Link to="/login" className="nav-link">Вход</Link>
              <Link to="/register" className="nav-link nav-link-accent">Регистрация</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}