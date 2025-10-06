import axios from 'axios';

const API_URL = '/api/employees';

export interface Employee {
  id: number;
  name: string;
  email: string;
  position: string;
}

export interface EmployeeFormData {
  name: string;
  email: string;
  position: string;
}

const employeeService = {
  // Get all employees
  getAllEmployees: async (): Promise<Employee[]> => {
    const response = await axios.get<Employee[]>(API_URL);
    return response.data;
  },

  // Get single employee
  getEmployeeById: async (id: number): Promise<Employee> => {
    const response = await axios.get<Employee>(`${API_URL}/${id}`);
    return response.data;
  },

  // Create employee
  createEmployee: async (employeeData: EmployeeFormData): Promise<Employee> => {
    const response = await axios.post<Employee>(API_URL, employeeData);
    return response.data;
  },

  // Update employee
  updateEmployee: async (id: number, employeeData: EmployeeFormData): Promise<Employee> => {
    const response = await axios.put<Employee>(`${API_URL}/${id}`, employeeData);
    return response.data;
  },

  // Delete employee
  deleteEmployee: async (id: number): Promise<void> => {
    await axios.delete(`${API_URL}/${id}`);
  },

  // Search employees
  searchEmployees: async (searchTerm: string): Promise<Employee[]> => {
    const response = await axios.get<Employee[]>(`${API_URL}/search/${searchTerm}`);
    return response.data;
  }
};

export default employeeService;