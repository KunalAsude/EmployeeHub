'use client';

import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import employeeService from '../services/employeeService';

export default function Dashboard() {
  const [employeeCount, setEmployeeCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEmployeeCount = async () => {
      try {
        const employees = await employeeService.getAllEmployees();
        setEmployeeCount(employees.length);
      } catch (error) {
        console.error('Error fetching employee count:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchEmployeeCount();
  }, []);

  const stats = [
    {
      title: 'Total Employees',
      value: loading ? '...' : employeeCount.toString(),
      icon: '👥',
      color: 'from-blue-500 to-indigo-600',
      bgColor: 'from-blue-50 to-indigo-50',
      textColor: 'text-blue-700'
    },
    {
      title: 'Active Projects',
      value: '12',
      icon: '📊',
      color: 'from-green-500 to-teal-600',
      bgColor: 'from-green-50 to-teal-50',
      textColor: 'text-green-700'
    },
    {
      title: 'Pending Tasks',
      value: '8',
      icon: '⏳',
      color: 'from-yellow-500 to-orange-600',
      bgColor: 'from-yellow-50 to-orange-50',
      textColor: 'text-yellow-700'
    },
    {
      title: 'Completed This Month',
      value: '24',
      icon: '✅',
      color: 'from-purple-500 to-pink-600',
      bgColor: 'from-purple-50 to-pink-50',
      textColor: 'text-purple-700'
    }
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
                  Executive Dashboard
                </h2>
                <p className="text-gray-600 dark:text-gray-300 text-xl leading-relaxed">
                  Comprehensive business intelligence and team performance metrics for strategic decision making.
                </p>
                <div className="mt-6 flex items-center space-x-6">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">System Online</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                    <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">Last Updated: Just Now</span>
                  </div>
                </div>
              </div>
              <div className="hidden lg:flex items-center space-x-6 ml-12">
                <div className="bg-gradient-to-r from-blue-500 to-indigo-600 rounded-3xl p-6 text-white shadow-xl">
                  <div className="text-4xl font-bold">{loading ? '...' : employeeCount}</div>
                  <div className="text-lg opacity-90">Active Employees</div>
                </div>
                <div className="bg-gradient-to-r from-green-500 to-teal-500 rounded-3xl p-6 text-white shadow-xl">
                  <div className="text-4xl font-bold">98.5%</div>
                  <div className="text-lg opacity-90">Productivity Rate</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {stats.map((stat, index) => (
            <div key={index} className={`bg-gradient-to-br ${stat.bgColor} dark:from-gray-800 dark:to-gray-700 rounded-3xl p-8 shadow-2xl border border-gray-200/50 dark:border-gray-700/50 hover:shadow-3xl transition-all duration-500 transform hover:scale-105 hover:-translate-y-2`}>
              <div className="flex items-center justify-between mb-6">
                <div className="flex-1">
                  <p className={`text-lg font-bold ${stat.textColor} dark:text-gray-300 mb-2 uppercase tracking-wide`}>
                    {stat.title}
                  </p>
                  <p className={`text-5xl font-black ${stat.textColor} dark:text-white leading-none`}>
                    {stat.value}
                  </p>
                </div>
                <div className={`w-20 h-20 bg-gradient-to-br ${stat.color} rounded-3xl flex items-center justify-center shadow-xl`}>
                  <span className="text-3xl">{stat.icon}</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-gray-600 dark:text-gray-400">This Month</span>
                <div className="flex items-center space-x-1">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm font-semibold text-green-600">+12%</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 mb-12">
          <div className="xl:col-span-2 bg-white dark:bg-gray-800 rounded-3xl shadow-2xl p-10 border border-gray-200/50 dark:border-gray-700/50">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-3xl font-bold text-gray-900 dark:text-white">Recent Company Activity</h3>
              <button className="bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white px-6 py-3 rounded-2xl font-semibold transition-all duration-200 transform hover:scale-105 shadow-lg">
                View All
              </button>
            </div>
            <div className="space-y-6">
              <div className="flex items-center space-x-6 p-6 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-gray-700 dark:to-gray-600 rounded-3xl hover:shadow-lg transition-all duration-300">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-3xl flex items-center justify-center shadow-lg">
                  <span className="text-2xl text-white">👤</span>
                </div>
                <div className="flex-1">
                  <p className="text-lg font-bold text-gray-900 dark:text-white mb-1">New Senior Developer Hired</p>
                  <p className="text-gray-600 dark:text-gray-400 mb-2">Sarah Johnson joined the Engineering team</p>
                  <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400">
                    <span>Engineering Department</span>
                    <span>•</span>
                    <span>2 hours ago</span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="inline-block bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 px-4 py-2 rounded-2xl text-sm font-semibold">
                    New Hire
                  </span>
                </div>
              </div>
              <div className="flex items-center space-x-6 p-6 bg-gradient-to-r from-green-50 to-teal-50 dark:from-gray-700 dark:to-gray-600 rounded-3xl hover:shadow-lg transition-all duration-300">
                <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-teal-600 rounded-3xl flex items-center justify-center shadow-lg">
                  <span className="text-2xl text-white">�</span>
                </div>
                <div className="flex-1">
                  <p className="text-lg font-bold text-gray-900 dark:text-white mb-1">Q4 Performance Review Completed</p>
                  <p className="text-gray-600 dark:text-gray-400 mb-2">All departments achieved 95%+ performance targets</p>
                  <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400">
                    <span>HR Department</span>
                    <span>•</span>
                    <span>1 day ago</span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="inline-block bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 px-4 py-2 rounded-2xl text-sm font-semibold">
                    Completed
                  </span>
                </div>
              </div>
              <div className="flex items-center space-x-6 p-6 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-gray-700 dark:to-gray-600 rounded-3xl hover:shadow-lg transition-all duration-300">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-600 rounded-3xl flex items-center justify-center shadow-lg">
                  <span className="text-2xl text-white">🎯</span>
                </div>
                <div className="flex-1">
                  <p className="text-lg font-bold text-gray-900 dark:text-white mb-1">Company Revenue Target Achieved</p>
                  <p className="text-gray-600 dark:text-gray-400 mb-2">$2.4M quarterly revenue milestone reached</p>
                  <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400">
                    <span>Finance Department</span>
                    <span>•</span>
                    <span>3 days ago</span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="inline-block bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-300 px-4 py-2 rounded-2xl text-sm font-semibold">
                    Milestone
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl p-10 border border-gray-200/50 dark:border-gray-700/50">
            <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">Executive Actions</h3>
            <div className="grid grid-cols-1 gap-6">
              <button className="group p-8 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-gray-700 dark:to-gray-600 rounded-3xl hover:shadow-xl transition-all duration-300 transform hover:scale-105 hover:-translate-y-1">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-3xl flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:shadow-xl transition-all duration-300">
                  <span className="text-3xl text-white">➕</span>
                </div>
                <p className="text-xl font-bold text-gray-900 dark:text-white text-center mb-2">Add New Employee</p>
                <p className="text-gray-600 dark:text-gray-400 text-center text-sm">Onboard team members quickly</p>
              </button>
              <button className="group p-8 bg-gradient-to-br from-green-50 to-teal-50 dark:from-gray-700 dark:to-gray-600 rounded-3xl hover:shadow-xl transition-all duration-300 transform hover:scale-105 hover:-translate-y-1">
                <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-teal-600 rounded-3xl flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:shadow-xl transition-all duration-300">
                  <span className="text-3xl text-white">📊</span>
                </div>
                <p className="text-xl font-bold text-gray-900 dark:text-white text-center mb-2">Generate Reports</p>
                <p className="text-gray-600 dark:text-gray-400 text-center text-sm">Business intelligence insights</p>
              </button>
              <button className="group p-8 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-gray-700 dark:to-gray-600 rounded-3xl hover:shadow-xl transition-all duration-300 transform hover:scale-105 hover:-translate-y-1">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-600 rounded-3xl flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:shadow-xl transition-all duration-300">
                  <span className="text-3xl text-white">⚙️</span>
                </div>
                <p className="text-xl font-bold text-gray-900 dark:text-white text-center mb-2">System Settings</p>
                <p className="text-gray-600 dark:text-gray-400 text-center text-sm">Configure platform preferences</p>
              </button>
              <button className="group p-8 bg-gradient-to-br from-yellow-50 to-orange-50 dark:from-gray-700 dark:to-gray-600 rounded-3xl hover:shadow-xl transition-all duration-300 transform hover:scale-105 hover:-translate-y-1">
                <div className="w-16 h-16 bg-gradient-to-br from-yellow-500 to-orange-600 rounded-3xl flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:shadow-xl transition-all duration-300">
                  <span className="text-3xl text-white">📈</span>
                </div>
                <p className="text-xl font-bold text-gray-900 dark:text-white text-center mb-2">Performance Analytics</p>
                <p className="text-gray-600 dark:text-gray-400 text-center text-sm">Advanced metrics dashboard</p>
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