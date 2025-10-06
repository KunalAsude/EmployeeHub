'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';

interface NavbarProps {
  onAddEmployee?: () => void;
  employeeCount: number;
}

const Navbar: React.FC<NavbarProps> = ({ onAddEmployee, employeeCount }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const isActive = (path: string) => pathname === path;

  const handleAddEmployee = () => {
    if (onAddEmployee && typeof onAddEmployee === 'function' && onAddEmployee !== (() => {})) {
      // If we're on the home page and have a proper handler, use it
      onAddEmployee();
    } else {
      // Otherwise, redirect to home page where the add employee functionality works
      router.push('/?addEmployee=true');
    }
  };

  return (
    <nav className="bg-gradient-to-r from-slate-900 via-purple-900 to-slate-900 shadow-2xl border-b border-purple-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-4">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-pink-400 rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-lg">👥</span>
              </div>
            </div>
            <div className="hidden md:block">
              <h1 className="text-xl font-bold text-white">EmployeeHub</h1>
              <p className="text-purple-200 text-xs">Management System</p>
            </div>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <div className="flex items-center space-x-6">
              <div className="bg-white/10 backdrop-blur-sm rounded-lg px-4 py-2 border border-white/20">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  <span className="text-white text-sm font-medium">
                    {employeeCount} {employeeCount === 1 ? 'Employee' : 'Employees'}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <Link
                href="/"
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                  isActive('/')
                    ? 'text-white bg-white/20'
                    : 'text-purple-200 hover:text-white hover:bg-white/10'
                }`}
              >
                Home
              </Link>
              <Link
                href="/dashboard"
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                  isActive('/dashboard')
                    ? 'text-white bg-white/20'
                    : 'text-purple-200 hover:text-white hover:bg-white/10'
                }`}
              >
                Dashboard
              </Link>
              <Link
                href="/reports"
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                  isActive('/reports')
                    ? 'text-white bg-white/20'
                    : 'text-purple-200 hover:text-white hover:bg-white/10'
                }`}
              >
                Reports
              </Link>
              <Link
                href="/settings"
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                  isActive('/settings')
                    ? 'text-white bg-white/20'
                    : 'text-purple-200 hover:text-white hover:bg-white/10'
                }`}
              >
                Settings
              </Link>
            </div>

            <button
              onClick={handleAddEmployee}
              className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white px-6 py-2 rounded-lg font-semibold shadow-lg transform hover:scale-105 transition-all duration-200 flex items-center space-x-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
              <span>Add Employee</span>
            </button>
          </div>

          <div className="md:hidden">
            <button
              onClick={toggleMenu}
              className="bg-white/10 backdrop-blur-sm p-2 rounded-lg text-white hover:bg-white/20 transition-colors duration-200 border border-white/20"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden border-t border-purple-500/20 bg-slate-900/95 backdrop-blur-sm">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <div className="flex items-center justify-center py-3 border-b border-purple-500/20">
                <div className="bg-white/10 backdrop-blur-sm rounded-lg px-4 py-2 border border-white/20">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                    <span className="text-white text-sm font-medium">
                      {employeeCount} {employeeCount === 1 ? 'Employee' : 'Employees'}
                    </span>
                  </div>
                </div>
              </div>

              <Link
                href="/"
                className={`text-purple-200 hover:text-white block px-3 py-2 rounded-md text-base font-medium w-full text-left transition-colors duration-200 ${
                  isActive('/') ? 'bg-white/20' : ''
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </Link>
              <Link
                href="/dashboard"
                className={`text-purple-200 hover:text-white block px-3 py-2 rounded-md text-base font-medium w-full text-left transition-colors duration-200 ${
                  isActive('/dashboard') ? 'bg-white/20' : ''
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                Dashboard
              </Link>
              <Link
                href="/reports"
                className={`text-purple-200 hover:text-white block px-3 py-2 rounded-md text-base font-medium w-full text-left transition-colors duration-200 ${
                  isActive('/reports') ? 'bg-white/20' : ''
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                Reports
              </Link>
              <Link
                href="/settings"
                className={`text-purple-200 hover:text-white block px-3 py-2 rounded-md text-base font-medium w-full text-left transition-colors duration-200 ${
                  isActive('/settings') ? 'bg-white/20' : ''
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                Settings
              </Link>

              <div className="pt-4 border-t border-purple-500/20">
                <button
                  onClick={() => {
                    handleAddEmployee();
                    setIsMenuOpen(false);
                  }}
                  className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white w-full px-6 py-3 rounded-lg font-semibold shadow-lg transform hover:scale-105 transition-all duration-200 flex items-center justify-center space-x-2"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                  <span>Add Employee</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;