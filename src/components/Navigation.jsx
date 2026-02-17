import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Home, LayoutDashboard, Info, LogIn, LogOut } from 'lucide-react';
import { isLoggedIn } from '../utils/storage';

const Navigation = ({ onLogout }) => {
  const location = useLocation();
  const loggedIn = isLoggedIn();

  const navLinks = [
    { to: '/', label: 'Home', icon: Home, public: true },
    { to: '/board', label: 'Board', icon: LayoutDashboard, protected: true },
    { to: '/about', label: 'About', icon: Info, public: true },
  ];

  const NavItem = ({ to, label, icon: Icon, isActive }) => (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
          isActive
            ? 'bg-gradient-primary text-white shadow-lg'
            : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
        }`
      }
    >
      <Icon size={18} />
      <span className="hidden sm:inline">{label}</span>
    </NavLink>
  );

  return (
    <nav className="flex items-center gap-2">
      {navLinks.map((link) => {
        // Show public links always, protected links only when logged in
        if (link.protected && !loggedIn) return null;
        
        return (
          <NavItem
            key={link.to}
            to={link.to}
            label={link.label}
            icon={link.icon}
          />
        );
      })}
      
      {/* Auth Button */}
      {loggedIn ? (
        <button
          onClick={onLogout}
          className="flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-gray-700 hover:bg-red-50 hover:text-red-600 transition-all duration-300"
        >
          <LogOut size={18} />
          <span className="hidden sm:inline">Logout</span>
        </button>
      ) : (
        location.pathname !== '/login' && (
          <NavLink
            to="/login"
            className="flex items-center gap-2 px-4 py-2 rounded-lg font-medium bg-gradient-primary text-white hover:shadow-lg transition-all duration-300"
          >
            <LogIn size={18} />
            <span className="hidden sm:inline">Login</span>
          </NavLink>
        )
      )}
    </nav>
  );
};

export default Navigation;
