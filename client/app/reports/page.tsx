'use client';

import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import employeeService from '../services/employeeService';

export default function Reports() {
  const [employeeCount, setEmployeeCount] = useState(0);

  useEffect(() => {
    const fetchEmployeeCount = async () => {
      try {
        const employees = await employeeService.getAllEmployees();
        setEmployeeCount(employees.length);
      } catch (error) {
        console.error('Error fetching employee count:', error);
      }
    };

    fetchEmployeeCount();
  }, []);

  const reportCards = [
    {
      title: 'Employee Distribution',
      description: 'Breakdown by department and role',
      icon: '📊',
      color: 'from-blue-500 to-indigo-600',
      stats: '12 Departments'
    },
    {
      title: 'Performance Metrics',
      description: 'Productivity and efficiency reports',
      icon: '📈',
      color: 'from-green-500 to-teal-600',
      stats: '94% Avg Rating'
    },
    {
      title: 'Attendance Report',
      description: 'Monthly attendance statistics',
      icon: '📅',
      color: 'from-purple-500 to-pink-600',
      stats: '96% Attendance'
    },
    {
      title: 'Salary Analysis',
      description: 'Compensation and benefits overview',
      icon: '💰',
      color: 'from-yellow-500 to-orange-600',
      stats: '$125K Avg Salary'
    }
  ];

  const recentReports = [
    { name: 'Monthly Performance Report', date: 'Oct 2025', status: 'Completed' },
    { name: 'Q3 Employee Survey Results', date: 'Sep 2025', status: 'Completed' },
    { name: 'Annual Review Summary', date: 'Aug 2025', status: 'Completed' },
    { name: 'Department Productivity Analysis', date: 'Jul 2025', status: 'Completed' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <Navbar employeeCount={employeeCount} />

      <main className="max-w-7xl mx-auto px-8 sm:px-6 lg:px-8 py-8">
        <div className="mb-12">
          <div className="bg-gradient-to-r from-white via-blue-50 to-indigo-50 dark:from-gray-800 dark:via-gray-700 dark:to-gray-800 rounded-3xl p-12 shadow-2xl border border-gray-200/50 dark:border-gray-700/50">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <h2 className="text-5xl font-bold text-gray-900 dark:text-white mb-4">
                  Corporate Reports & Analytics
                </h2>
                <p className="text-gray-600 dark:text-gray-300 text-xl leading-relaxed">
                  Enterprise-grade business intelligence and performance analytics for data-driven decision making.
                </p>
                <div className="mt-6 flex items-center space-x-6">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">Real-time Data</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                    <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">Last Updated: Live</span>
                  </div>
                </div>
              </div>
              <div className="hidden lg:flex items-center space-x-6 ml-12">
                <div className="bg-gradient-to-r from-green-500 to-teal-500 rounded-3xl p-6 text-white shadow-xl">
                  <div className="text-4xl font-bold">24</div>
                  <div className="text-lg opacity-90">Active Reports</div>
                </div>
                <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-3xl p-6 text-white shadow-xl">
                  <div className="text-4xl font-bold">156</div>
                  <div className="text-lg opacity-90">Data Points</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {reportCards.map((report, index) => (
            <div key={index} className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl p-8 border border-gray-200/50 dark:border-gray-700/50 hover:shadow-3xl transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 group">
              <div className="flex items-center justify-between mb-6">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className={`w-14 h-14 bg-gradient-to-br ${report.color} rounded-3xl flex items-center justify-center shadow-xl group-hover:shadow-2xl transition-all duration-300`}>
                      <span className="text-2xl">{report.icon}</span>
                    </div>
                    <span className="text-sm font-bold text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-700 px-3 py-1 rounded-2xl uppercase tracking-wide">
                      {report.stats}
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3 leading-tight">
                    {report.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 text-base leading-relaxed">
                    {report.description}
                  </p>
                </div>
              </div>
              <button className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white py-4 px-6 rounded-3xl font-bold transition-all duration-300 transform hover:scale-105 shadow-xl hover:shadow-2xl text-lg">
                Generate Report
              </button>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-xl p-8 border border-gray-200/50 dark:border-gray-700/50">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Recent Reports</h3>
            <div className="space-y-4">
              {recentReports.map((report, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-gradient-to-r from-gray-50 to-blue-50 dark:from-gray-700 dark:to-gray-600 rounded-2xl">
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center">
                      <span className="text-white text-sm">📄</span>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-900 dark:text-white">{report.name}</p>
                      <p className="text-xs text-gray-600 dark:text-gray-400">{report.date}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-xs font-semibold text-green-600 bg-green-100 dark:bg-green-900/30 px-2 py-1 rounded-lg">
                      {report.status}
                    </span>
                    <button className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-xl p-8 border border-gray-200/50 dark:border-gray-700/50">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Generate New Report</h3>
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  Report Type
                </label>
                <select className="w-full px-4 py-3 border-2 border-gray-200 dark:border-gray-600 rounded-2xl focus:outline-none focus:ring-4 focus:ring-blue-300 focus:border-blue-500 bg-white dark:bg-gray-700 dark:text-white transition-all duration-200">
                  <option>Employee Performance</option>
                  <option>Attendance Summary</option>
                  <option>Salary Analysis</option>
                  <option>Department Overview</option>
                  <option>Custom Report</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  Date Range
                </label>
                <select className="w-full px-4 py-3 border-2 border-gray-200 dark:border-gray-600 rounded-2xl focus:outline-none focus:ring-4 focus:ring-blue-300 focus:border-blue-500 bg-white dark:bg-gray-700 dark:text-white transition-all duration-200">
                  <option>Last 30 days</option>
                  <option>Last 3 months</option>
                  <option>Last 6 months</option>
                  <option>Last year</option>
                  <option>Custom range</option>
                </select>
              </div>

              <button className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white py-4 px-6 rounded-2xl font-semibold transition-all duration-200 transform hover:scale-105 shadow-lg">
                Generate Report
              </button>
            </div>
          </div>
        </div>
      </main>

      <footer className="bg-gradient-to-r from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-900 border-t border-gray-300 dark:border-gray-700 mt-16">
        <div className="max-w-7xl mx-auto px-8 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center">
                <span className="text-lg">👥</span>
              </div>
              <span className="text-xl font-bold text-gray-700 dark:text-gray-300">Employee Management System</span>
            </div>
            <p className="text-gray-600 dark:text-gray-400">
              © 2025 Employee Management System. Built with ❤️ using Next.js and Tailwind CSS.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}