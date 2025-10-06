'use client';

import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import employeeService from '../services/employeeService';

export default function Settings() {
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

  const [settings, setSettings] = useState({
    notifications: true,
    emailAlerts: false,
    darkMode: false,
    autoSave: true,
    language: 'en',
    timezone: 'UTC'
  });

  const handleSettingChange = (setting: string, value: boolean | string) => {
    setSettings(prev => ({
      ...prev,
      [setting]: value
    }));
  };

  const settingSections = [
    {
      title: 'Notifications',
      icon: '🔔',
      items: [
        {
          label: 'Push Notifications',
          description: 'Receive notifications for important updates',
          key: 'notifications',
          type: 'toggle'
        },
        {
          label: 'Email Alerts',
          description: 'Get email notifications for system events',
          key: 'emailAlerts',
          type: 'toggle'
        }
      ]
    },
    {
      title: 'Appearance',
      icon: '🎨',
      items: [
        {
          label: 'Dark Mode',
          description: 'Switch between light and dark themes',
          key: 'darkMode',
          type: 'toggle'
        }
      ]
    },
    {
      title: 'System',
      icon: '⚙️',
      items: [
        {
          label: 'Auto-save',
          description: 'Automatically save changes as you work',
          key: 'autoSave',
          type: 'toggle'
        },
        {
          label: 'Language',
          description: 'Choose your preferred language',
          key: 'language',
          type: 'select',
          options: [
            { value: 'en', label: 'English' },
            { value: 'es', label: 'Spanish' },
            { value: 'fr', label: 'French' },
            { value: 'de', label: 'German' }
          ]
        },
        {
          label: 'Timezone',
          description: 'Set your local timezone',
          key: 'timezone',
          type: 'select',
          options: [
            { value: 'UTC', label: 'UTC' },
            { value: 'EST', label: 'Eastern Time' },
            { value: 'PST', label: 'Pacific Time' },
            { value: 'GMT', label: 'Greenwich Mean Time' }
          ]
        }
      ]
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
                  Enterprise System Settings
                </h2>
                <p className="text-gray-600 dark:text-gray-300 text-xl leading-relaxed">
                  Comprehensive platform configuration and enterprise-level system management tools.
                </p>
                <div className="mt-6 flex items-center space-x-6">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">All Systems Operational</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                    <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">Auto-saved: 2 min ago</span>
                  </div>
                </div>
              </div>
              <div className="hidden lg:flex items-center space-x-6 ml-12">
                <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-3xl p-6 text-white shadow-xl">
                  <div className="text-4xl font-bold">12</div>
                  <div className="text-lg opacity-90">Active Configurations</div>
                </div>
                <div className="bg-gradient-to-r from-yellow-500 to-orange-500 rounded-3xl p-6 text-white shadow-xl">
                  <div className="text-4xl font-bold">99.9%</div>
                  <div className="text-lg opacity-90">Uptime</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          <div className="lg:col-span-2 space-y-8">
            {settingSections.map((section, sectionIndex) => (
              <div key={sectionIndex} className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl p-10 border border-gray-200/50 dark:border-gray-700/50">
                <div className="flex items-center space-x-6 mb-8">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-3xl flex items-center justify-center shadow-xl">
                    <span className="text-3xl">{section.icon}</span>
                  </div>
                  <div>
                    <h3 className="text-3xl font-bold text-gray-900 dark:text-white">
                      {section.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 text-lg mt-1">
                      Configure {section.title.toLowerCase()} preferences
                    </p>
                  </div>
                </div>

                <div className="space-y-8">
                  {section.items.map((item, itemIndex) => (
                    <div key={itemIndex} className="flex items-center justify-between p-8 bg-gradient-to-r from-gray-50 to-blue-50 dark:from-gray-700 dark:to-gray-600 rounded-3xl hover:shadow-lg transition-all duration-300">
                      <div className="flex-1">
                        <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-1">
                          {item.label}
                        </h4>
                        <p className="text-xs text-gray-600 dark:text-gray-400">
                          {item.description}
                        </p>
                      </div>

                      {item.type === 'toggle' && (
                        <button
                          onClick={() => handleSettingChange(item.key, !settings[item.key as keyof typeof settings])}
                          className={`relative inline-flex h-8 w-16 items-center rounded-full transition-colors duration-200 ${
                            settings[item.key as keyof typeof settings]
                              ? 'bg-blue-600'
                              : 'bg-gray-200 dark:bg-gray-600'
                          }`}
                        >
                          <span
                            className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform duration-200 ${
                              settings[item.key as keyof typeof settings] ? 'translate-x-9' : 'translate-x-1'
                            }`}
                          />
                        </button>
                      )}

                      {item.type === 'select' && (
                        <select
                          value={settings[item.key as keyof typeof settings] as string}
                          onChange={(e) => handleSettingChange(item.key, e.target.value)}
                          className="px-6 py-3 border-2 border-gray-200 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-4 focus:ring-blue-300 focus:border-blue-500 bg-white dark:bg-gray-700 dark:text-white text-base transition-all duration-200"
                        >
                          {item.options?.map((option) => (
                            <option key={option.value} value={option.value}>
                              {option.label}
                            </option>
                          ))}
                        </select>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-8">
            <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-xl p-8 border border-gray-200/50 dark:border-gray-700/50">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Quick Actions</h3>
              <div className="space-y-4">
                <button className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white py-4 px-6 rounded-2xl font-semibold text-lg transition-all duration-200 transform hover:scale-105 shadow-lg">
                  Save Settings
                </button>
                <button className="w-full bg-gradient-to-r from-green-500 to-teal-600 hover:from-green-600 hover:to-teal-700 text-white py-4 px-6 rounded-2xl font-semibold text-lg transition-all duration-200 transform hover:scale-105 shadow-lg">
                  Export Settings
                </button>
                <button className="w-full bg-gradient-to-r from-yellow-500 to-orange-600 hover:from-yellow-600 hover:to-orange-700 text-white py-4 px-6 rounded-2xl font-semibold text-lg transition-all duration-200 transform hover:scale-105 shadow-lg">
                  Reset to Default
                </button>
              </div>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-xl p-8 border border-gray-200/50 dark:border-gray-700/50">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">System Information</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center py-2 border-b border-gray-200 dark:border-gray-600">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Version</span>
                  <span className="text-sm font-semibold text-gray-900 dark:text-white">1.0.0</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-gray-200 dark:border-gray-600">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Last Updated</span>
                  <span className="text-sm font-semibold text-gray-900 dark:text-white">Oct 6, 2025</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-gray-200 dark:border-gray-600">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Database</span>
                  <span className="text-sm font-semibold text-gray-900 dark:text-white">SQLite</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-sm text-gray-600 dark:text-gray-400">API Status</span>
                  <span className="text-sm font-semibold text-green-600 bg-green-100 dark:bg-green-900/30 px-2 py-1 rounded-lg">
                    Online
                  </span>
                </div>
              </div>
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