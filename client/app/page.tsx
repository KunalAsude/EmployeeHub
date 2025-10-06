'use client';

import React, { useState, useEffect } from 'react';
import EmployeeList from './components/EmployeeList';
import EmployeeForm from './components/EmployeeForm';
import Modal from './components/Modal';
import Navbar from './components/Navbar';
import SearchBar from './components/SearchBar';
import { useSearchParams } from 'next/navigation';
import employeeService, { Employee, EmployeeFormData } from './services/employeeService';

export default function Home() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [filteredEmployees, setFilteredEmployees] = useState<Employee[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentEmployee, setCurrentEmployee] = useState<Employee | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const searchParams = useSearchParams();

  useEffect(() => {
    fetchEmployees();
  }, []);

  useEffect(() => {
    // Check if we should open the add employee modal
    const addEmployee = searchParams.get('addEmployee');
    if (addEmployee === 'true') {
      setCurrentEmployee(null);
      setIsModalOpen(true);
      // Clean up the URL
      window.history.replaceState({}, '', '/');
    }
  }, [searchParams]);

  useEffect(() => {
    if (searchTerm.trim() === '') {
      setFilteredEmployees(employees);
    } else {
      const term = searchTerm.toLowerCase();
      const filtered = employees.filter(emp =>
        emp.name.toLowerCase().includes(term) ||
        emp.email.toLowerCase().includes(term) ||
        emp.position.toLowerCase().includes(term)
      );
      setFilteredEmployees(filtered);
    }
  }, [searchTerm, employees]);

  const fetchEmployees = async () => {
    setLoading(true);
    try {
      const data = await employeeService.getAllEmployees();
      setEmployees(data);
      setError('');
    } catch (err) {
      setError('Failed to fetch employees. Please check if the backend server is running.');
      console.error('Error fetching employees:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddClick = () => {
    setCurrentEmployee(null);
    setIsModalOpen(true);
  };

  const handleEditClick = (employee: Employee) => {
    setCurrentEmployee(employee);
    setIsModalOpen(true);
  };

  const handleSubmit = async (formData: EmployeeFormData) => {
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      if (currentEmployee) {
        await employeeService.updateEmployee(currentEmployee.id, formData);
        setSuccess(`✓ Employee "${formData.name}" updated successfully!`);
      } else {
        await employeeService.createEmployee(formData);
        setSuccess(`✓ Employee "${formData.name}" added successfully!`);
      }

      setIsModalOpen(false);
      setCurrentEmployee(null);
      fetchEmployees();

      setTimeout(() => setSuccess(''), 4000);
    } catch (err: unknown) {
      const error = err as { response?: { data?: { message?: string } } };
      setError(error.response?.data?.message || 'An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number, name: string) => {
    if (window.confirm(`Are you sure you want to delete "${name}"?`)) {
      setLoading(true);
      setError('');
      setSuccess('');

      try {
        await employeeService.deleteEmployee(id);
        setSuccess(`✓ Employee "${name}" deleted successfully!`);
        fetchEmployees();

        setTimeout(() => setSuccess(''), 4000);
      } catch (err: unknown) {
        const error = err as { response?: { data?: { message?: string } } };
        setError(error.response?.data?.message || 'Failed to delete employee. Please try again.');
      } finally {
        setLoading(false);
      }
    }
  };

  const handleCancel = () => {
    setIsModalOpen(false);
    setCurrentEmployee(null);
  };

  const handleSearch = (term: string) => {
    setSearchTerm(term);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <Navbar onAddEmployee={handleAddClick} employeeCount={employees.length} />

      <main className="max-w-7xl mx-auto px-8 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <div className="bg-gradient-to-r from-white via-blue-50 to-indigo-50 dark:from-gray-800 dark:via-gray-700 dark:to-gray-800 rounded-3xl p-8 shadow-xl border border-gray-200/50 dark:border-gray-700/50">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                  Welcome to EmployeeHub
                </h2>
                <p className="text-gray-600 dark:text-gray-300 text-lg">
                  Manage your team efficiently with our comprehensive employee management system
                </p>
              </div>
              <div className="hidden md:flex items-center space-x-4">
                <div className="bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl p-4 text-white">
                  <div className="text-2xl font-bold">{employees.length}</div>
                  <div className="text-sm opacity-90">Total Employees</div>
                </div>
                <div className="bg-gradient-to-r from-green-500 to-teal-500 rounded-2xl p-4 text-white">
                  <div className="text-2xl font-bold">100%</div>
                  <div className="text-sm opacity-90">System Health</div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {error && (
          <div className="mb-8 bg-gradient-to-r from-red-50 to-pink-50 dark:from-red-900/20 dark:to-pink-900/20 border-2 border-red-200 dark:border-red-800 rounded-3xl p-6 shadow-xl">
            <div className="flex">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-red-100 dark:bg-red-900/30 rounded-2xl flex items-center justify-center">
                  <svg className="h-6 w-6 text-red-600 dark:text-red-400" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>
              <div className="ml-4 flex-1">
                <p className="text-base font-semibold text-red-800 dark:text-red-200">{error}</p>
              </div>
              <div className="ml-auto pl-4">
                <button
                  className="inline-flex rounded-2xl p-2 text-red-400 hover:bg-red-100 dark:hover:bg-red-800 focus:outline-none focus:ring-4 focus:ring-red-300 dark:focus:ring-red-600 transition-all duration-200"
                  onClick={() => setError('')}
                >
                  <span className="sr-only">Dismiss</span>
                  <svg className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        )}

        {success && (
          <div className="mb-8 bg-gradient-to-r from-emerald-50 to-teal-50 dark:from-emerald-900/20 dark:to-teal-900/20 border-2 border-emerald-200 dark:border-emerald-800 rounded-3xl p-6 shadow-xl">
            <div className="flex">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-900/30 rounded-2xl flex items-center justify-center">
                  <svg className="h-6 w-6 text-emerald-600 dark:text-emerald-400" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>
              <div className="ml-4 flex-1">
                <p className="text-base font-semibold text-emerald-800 dark:text-emerald-200">{success}</p>
              </div>
              <div className="ml-auto pl-4">
                <button
                  className="inline-flex rounded-2xl p-2 text-emerald-400 hover:bg-emerald-100 dark:hover:bg-emerald-800 focus:outline-none focus:ring-4 focus:ring-emerald-300 dark:focus:ring-emerald-600 transition-all duration-200"
                  onClick={() => setSuccess('')}
                >
                  <span className="sr-only">Dismiss</span>
                  <svg className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        )}

        <SearchBar onSearch={handleSearch} />

        <EmployeeList
          employees={filteredEmployees}
          onEdit={handleEditClick}
          onDelete={handleDelete}
          loading={loading}
        />

        {searchTerm && filteredEmployees.length === 0 && !loading && (
          <div className="text-center py-16 bg-white dark:bg-gray-800 rounded-3xl shadow-2xl">
            <div className="mx-auto w-32 h-32 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-600 rounded-full flex items-center justify-center mb-8">
              <span className="text-6xl">🔍</span>
            </div>
            <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">No Results Found</h3>
            <p className="text-gray-600 dark:text-gray-400 text-lg max-w-md mx-auto">
              No employees match your search for <span className="font-semibold text-indigo-600 dark:text-indigo-400">&ldquo;{searchTerm}&rdquo;</span>
            </p>
          </div>
        )}
      </main>

      <Modal isOpen={isModalOpen} onClose={handleCancel} size="full">
        <EmployeeForm
          employee={currentEmployee}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
        />
      </Modal>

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
