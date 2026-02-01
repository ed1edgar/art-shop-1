'use client';

import React from 'react';
import Link from 'next/link';
import { FaBars, FaUser, FaSignOutAlt } from 'react-icons/fa';
import { NavbarProps } from '../types';
import { useSession, signOut } from 'next-auth/react';

const Navbar: React.FC<NavbarProps> = ({ isScrolled, onNavigate, isPortfolioPage = false }) => {
  const { data: session, status } = useSession();

  const handleSignOut = async () => {
    await signOut({ callbackUrl: '/' });
  };

  return (
    <nav className={`fixed top-6 left-1/2 transform -translate-x-1/2 w-auto max-w-7xl mx-4 py-3 px-8 flex justify-between items-center bg-white bg-opacity-95 backdrop-blur-md z-50 transition-all duration-300 rounded-full shadow-lg hover:shadow-xl ${
      isScrolled ? 'shadow-2xl' : 'shadow-lg'
    }`}>
      <Link href="/" className="text-xl font-bold text-indigo-600 tracking-tight mr-10">DevPort</Link>
      
      <div className="hidden md:flex space-x-8">
        {isPortfolioPage && (
          <button 
            onClick={() => onNavigate('about')} 
            className="nav-link text-gray-700 hover:text-indigo-600 transition-colors"
          >
            About
          </button>
        )}
        {isPortfolioPage && (
          <button 
            onClick={() => onNavigate('skills')} 
            className="nav-link text-gray-700 hover:text-indigo-600 transition-colors"
          >
            Skills
          </button>
        )}
        <Link 
          href="/portfolio" 
          className="nav-link text-gray-700 hover:text-indigo-600 transition-colors mr-8"
        >
          Portfolio
        </Link>
        {isPortfolioPage && (
          <button 
            onClick={() => onNavigate('contact')} 
            className="nav-link text-gray-700 hover:text-indigo-600 transition-colors mr-8"
          >
            Contact
          </button>
        )}
      </div>

      <div className="hidden md:flex items-center space-x-4">
        {status === 'loading' ? (
          <div className="w-8 h-8 border-t-2 border-indigo-600 border-solid rounded-full animate-spin"></div>
        ) : session ? (
          <div className="flex items-center space-x-4">
            {session.user.role === 'ADMIN' && (
              <Link 
                href="/admin" 
                className="text-sm text-indigo-600 hover:text-indigo-800 transition-colors"
              >
                Admin Dashboard
              </Link>
            )}
            <div className="flex items-center space-x-2 text-sm text-gray-700">
              <FaUser className="text-indigo-600" />
              <span>{session.user.username}</span>
              <span className="text-xs text-gray-500">({session.user.role})</span>
            </div>
            <button
              onClick={handleSignOut}
              className="flex items-center space-x-1 text-sm text-red-600 hover:text-red-800 transition-colors"
            >
              <FaSignOutAlt />
              <span>Sign Out</span>
            </button>
          </div>
        ) : (
          <div className="flex items-center space-x-4">
            <Link 
              href="/auth/signin" 
              className="text-sm text-indigo-600 hover:text-indigo-800 transition-colors"
            >
              Sign In
            </Link>
            <Link 
              href="/auth/signup" 
              className="text-sm bg-indigo-600 text-white px-4 py-2 rounded-full hover:bg-indigo-700 transition-colors"
            >
              Sign Up
            </Link>
          </div>
        )}
      </div>

      <button className="md:hidden text-gray-700">
        <FaBars className="text-xl" />
      </button>
    </nav>
  );
};

export default Navbar;
