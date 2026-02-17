import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Github, Linkedin, Mail, Heart, CheckSquare, Zap, Shield, TrendingUp } from 'lucide-react';

const Footer = () => {
  const navigate = useNavigate();
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { label: 'Home', path: '/' },
    { label: 'About', path: '/about' },
    { label: 'Login', path: '/login' },
    { label: 'Get Started', path: '/login' },
  ];

  const features = [
    { icon: Zap, label: 'Fast & Intuitive' },
    { icon: Shield, label: 'Secure' },
    { icon: TrendingUp, label: 'Track Progress' },
  ];

  return (
    <footer className="bg-gradient-to-br from-gray-50 to-purple-50 border-t border-gray-200 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-6">
          {/* Brand Section */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-3">
              <div className="bg-gradient-primary rounded-lg p-2">
                <CheckSquare className="text-white" size={20} />
              </div>
              <h3 className="text-lg font-bold gradient-text">TaskFlow</h3>
            </div>
            <p className="text-sm text-gray-600 mb-4 max-w-md">
              A modern task management application designed to help you stay organized,
              boost productivity, and achieve your goals with ease.
            </p>
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <span>Made with</span>
              <Heart size={12} className="text-red-500 fill-red-500" />
              <span>using React, Vite & Tailwind CSS by Harsh K</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold text-gray-900 mb-3">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => navigate(link.path)}
                    className="text-sm text-gray-600 hover:text-purple-600 transition-colors hover:translate-x-1 inline-block"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Features */}
          <div>
            <h4 className="text-sm font-semibold text-gray-900 mb-3">Features</h4>
            <ul className="space-y-2">
              {features.map((feature, index) => (
                <li key={index} className="flex items-center gap-2 text-sm text-gray-600">
                  <feature.icon size={14} className="text-purple-600" />
                  <span>{feature.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 border-t border-gray-200">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Copyright */}
            <div className="text-center md:text-left">
              <p className="text-sm text-gray-600">
                © {currentYear} TaskFlow. All rights reserved.
              </p>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-purple-600 transition-all duration-300 hover:scale-110"
                aria-label="GitHub"
                title="Follow us on GitHub"
              >
                <Github size={20} />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-purple-600 transition-all duration-300 hover:scale-110"
                aria-label="LinkedIn"
                title="Connect on LinkedIn"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="mailto:support@taskflow.com"
                className="text-gray-400 hover:text-purple-600 transition-all duration-300 hover:scale-110"
                aria-label="Email"
                title="Email us"
              >
                <Mail size={20} />
              </a>
            </div>

            {/* Additional Links */}
            <div className="flex items-center gap-4 text-xs text-gray-500">
              <button className="hover:text-purple-600 transition-colors">Privacy Policy</button>
              <span>•</span>
              <button className="hover:text-purple-600 transition-colors">Terms of Service</button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
