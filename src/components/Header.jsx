import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { CheckSquare, BarChart3, User, LogOut, Settings } from 'lucide-react';
import { getCurrentUser, setLoggedIn, clearCurrentUser, getTasks } from '../utils/storage';
import Navigation from './Navigation';

const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const currentUser = getCurrentUser();
  const [showUserMenu, setShowUserMenu] = useState(false);

  const handleLogout = () => {
    setLoggedIn(false);
    clearCurrentUser();
    navigate('/');
    setShowUserMenu(false);
  };

  // Get task statistics for logged-in users on board page
  const getTaskStats = () => {
    if (!currentUser || location.pathname !== '/board') return null;

    const tasks = getTasks();
    const todoCount = tasks.filter(t => t.status === 'todo').length;
    const doingCount = tasks.filter(t => t.status === 'doing').length;
    const doneCount = tasks.filter(t => t.status === 'done').length;

    return { todoCount, doingCount, doneCount, total: tasks.length };
  };

  const stats = getTaskStats();

  return (
    <header className="bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-sm sticky top-0 z-50 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Branding */}
          <div
            className="flex items-center gap-3 cursor-pointer hover-glow transition-all group"
            onClick={() => navigate('/')}
          >
            <div className="bg-gradient-primary rounded-lg p-2 group-hover:shadow-lg transition-all">
              <CheckSquare className="text-white" size={24} />
            </div>
            <div>
              <h1 className="text-xl font-bold gradient-text">TaskFlow</h1>
              <p className="text-xs text-gray-500 hidden sm:block">Organize. Track. Achieve.</p>
            </div>
          </div>

          {/* Task Statistics (visible on board page) */}
          {stats && (
            <div className="hidden md:flex items-center gap-4 bg-gradient-to-r from-purple-50 to-pink-50 px-4 py-2 rounded-lg border border-purple-100">
              <div className="flex items-center gap-2">
                <BarChart3 size={16} className="text-purple-600" />
                <span className="text-xs font-medium text-gray-600">Tasks:</span>
              </div>
              <div className="flex items-center gap-3 text-xs">
                <div className="flex items-center gap-1">
                  <span className="font-semibold text-blue-600">{stats.todoCount}</span>
                  <span className="text-gray-500">Todo</span>
                </div>
                <div className="w-px h-4 bg-gray-300"></div>
                <div className="flex items-center gap-1">
                  <span className="font-semibold text-amber-600">{stats.doingCount}</span>
                  <span className="text-gray-500">Doing</span>
                </div>
                <div className="w-px h-4 bg-gray-300"></div>
                <div className="flex items-center gap-1">
                  <span className="font-semibold text-green-600">{stats.doneCount}</span>
                  <span className="text-gray-500">Done</span>
                </div>
              </div>
            </div>
          )}

          {/* Navigation */}
          <Navigation onLogout={handleLogout} />

          {/* User Profile with Dropdown */}
          {currentUser && (
            <div className="relative hidden lg:block">
              <button
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="flex items-center gap-3 hover:bg-gray-50 rounded-lg p-2 transition-all"
              >
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900">{currentUser.name}</p>
                  <p className="text-xs text-gray-500">{currentUser.email}</p>
                </div>
                <div className="w-10 h-10 rounded-full bg-gradient-primary flex items-center justify-center shadow-lg ring-2 ring-white">
                  <span className="text-white font-semibold text-sm">
                    {currentUser.name.charAt(0).toUpperCase()}
                  </span>
                </div>
              </button>

              {/* Dropdown Menu */}
              {showUserMenu && (
                <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-2xl border border-gray-200 py-2 scale-in">
                  <div className="px-4 py-3 border-b border-gray-100">
                    <p className="text-sm font-semibold text-gray-900">{currentUser.name}</p>
                    <p className="text-xs text-gray-500 mt-1">{currentUser.email}</p>
                  </div>

                  <button
                    onClick={() => {
                      setShowUserMenu(false);
                      navigate('/board');
                    }}
                    className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-purple-50 transition-colors flex items-center gap-2"
                  >
                    <User size={16} />
                    My Tasks
                  </button>

                  <button
                    onClick={() => setShowUserMenu(false)}
                    className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-purple-50 transition-colors flex items-center gap-2"
                  >
                    <Settings size={16} />
                    Settings
                  </button>

                  <div className="border-t border-gray-100 mt-2 pt-2">
                    <button
                      onClick={handleLogout}
                      className="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50 transition-colors flex items-center gap-2"
                    >
                      <LogOut size={16} />
                      Logout
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
