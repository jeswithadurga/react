import React, { useState } from 'react';
import InputField from './components/InputField';
import DataTable, { Column } from './components/DataTable';
import { useValidation } from './hooks/useValidation';
import { sampleUsers, User } from './data/sampleData';

function App() {
  // Form state
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: '',
    website: '',
  });

  // Validation setup
  const { errors, validateField, validateAll, clearErrors } = useValidation({
    firstName: { required: true, minLength: 2, maxLength: 50 },
    lastName: { required: true, minLength: 2, maxLength: 50 },
    email: { required: true, email: true },
    phone: { 
      pattern: /^\+?[\d\s\-\(\)]+$/,
      custom: (value) => {
        if (value && value.replace(/\D/g, '').length < 10) {
          return 'Phone number must have at least 10 digits';
        }
        return null;
      }
    },
    password: { 
      required: true, 
      minLength: 8,
      custom: (value) => {
        if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(value)) {
          return 'Password must contain at least one lowercase, uppercase, and number';
        }
        return null;
      }
    },
    website: { pattern: /^https?:\/\/.+/ },
  });

  const handleInputChange = (field: string) => (value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleInputBlur = (field: string) => () => {
    validateField(field, formData[field]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateAll(formData)) {
      alert('Form submitted successfully!');
      console.log('Form data:', formData);
    } else {
      console.log('Form has errors');
    }
  };

  const handleReset = () => {
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      password: '',
      website: '',
    });
    clearErrors();
  };

  // DataTable configuration
  const columns: Column<User>[] = [
    {
      key: 'id',
      title: 'ID',
      dataIndex: 'id',
      width: '80px',
      sortable: true,
      render: (value) => `#${value}`,
    },
    {
      key: 'name',
      title: 'Name',
      dataIndex: 'name',
      sortable: true,
      filterable: true,
      render: (value, record) => (
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold text-sm">
            {value.charAt(0).toUpperCase()}
          </div>
          <span className="font-medium text-gray-900">{value}</span>
        </div>
      ),
    },
    {
      key: 'email',
      title: 'Email',
      dataIndex: 'email',
      sortable: true,
      filterable: true,
      render: (value) => (
        <a href={`mailto:${value}`} className="text-blue-600 hover:text-blue-800 hover:underline">
          {value}
        </a>
      ),
    },
    {
      key: 'role',
      title: 'Role',
      dataIndex: 'role',
      sortable: true,
      filterable: true,
      render: (value) => (
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
          value === 'Admin' 
            ? 'bg-purple-100 text-purple-800' 
            : value === 'Moderator'
            ? 'bg-blue-100 text-blue-800'
            : 'bg-gray-100 text-gray-800'
        }`}>
          {value}
        </span>
      ),
    },
    {
      key: 'status',
      title: 'Status',
      dataIndex: 'status',
      sortable: true,
      filterable: true,
      render: (value) => (
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
          value === 'Active' 
            ? 'bg-green-100 text-green-800' 
            : value === 'Inactive'
            ? 'bg-red-100 text-red-800'
            : 'bg-yellow-100 text-yellow-800'
        }`}>
          <div className={`w-1.5 h-1.5 rounded-full mr-1.5 ${
            value === 'Active' 
              ? 'bg-green-400' 
              : value === 'Inactive'
              ? 'bg-red-400'
              : 'bg-yellow-400'
          }`}></div>
          {value}
        </span>
      ),
    },
    {
      key: 'joinDate',
      title: 'Join Date',
      dataIndex: 'joinDate',
      sortable: true,
      render: (value) => new Date(value).toLocaleDateString(),
    },
    {
      key: 'lastLogin',
      title: 'Last Login',
      dataIndex: 'lastLogin',
      sortable: true,
      render: (value) => (
        <span className={value === 'Never' ? 'text-gray-500 italic' : 'text-gray-900'}>
          {value}
        </span>
      ),
    },
  ];

  const handleRowClick = (record: User, index: number) => {
    console.log('Row clicked:', record, 'at index:', index);
    alert(`Clicked on ${record.name} (${record.email})`);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            React Component Assignment
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Demonstrating InputField and DataTable components with advanced features including validation, 
            sorting, filtering, and pagination.
          </p>
        </div>

        <div className="space-y-12">
          {/* InputField Demo Section */}
          <section className="bg-white rounded-lg shadow-md p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
              <span className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center mr-3">
                📝
              </span>
              InputField Component Demo
            </h2>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <InputField
                  label="First Name"
                  placeholder="Enter your first name"
                  value={formData.firstName}
                  onChange={handleInputChange('firstName')}
                  onBlur={handleInputBlur('firstName')}
                  error={errors.firstName}
                  required
                  maxLength={50}
                />
                
                <InputField
                  label="Last Name"
                  placeholder="Enter your last name"
                  value={formData.lastName}
                  onChange={handleInputChange('lastName')}
                  onBlur={handleInputBlur('lastName')}
                  error={errors.lastName}
                  required
                  maxLength={50}
                />
              </div>
              
              <InputField
                label="Email Address"
                type="email"
                placeholder="your.email@example.com"
                value={formData.email}
                onChange={handleInputChange('email')}
                onBlur={handleInputBlur('email')}
                error={errors.email}
                required
                autoComplete="email"
              />
              
              <InputField
                label="Phone Number"
                type="tel"
                placeholder="+1 (555) 123-4567"
                value={formData.phone}
                onChange={handleInputChange('phone')}
                onBlur={handleInputBlur('phone')}
                error={errors.phone}
                autoComplete="tel"
              />
              
              <InputField
                label="Password"
                type="password"
                placeholder="Enter a secure password"
                value={formData.password}
                onChange={handleInputChange('password')}
                onBlur={handleInputBlur('password')}
                error={errors.password}
                required
                maxLength={100}
                autoComplete="new-password"
              />
              
              <InputField
                label="Website (Optional)"
                type="url"
                placeholder="https://your-website.com"
                value={formData.website}
                onChange={handleInputChange('website')}
                onBlur={handleInputBlur('website')}
                error={errors.website}
              />
              
              <div className="flex space-x-4 pt-4">
                <button
                  type="submit"
                  className="flex-1 bg-blue-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors duration-200"
                >
                  Submit Form
                </button>
                
                <button
                  type="button"
                  onClick={handleReset}
                  className="flex-1 bg-gray-200 text-gray-800 py-3 px-6 rounded-lg font-medium hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition-colors duration-200"
                >
                  Reset Form
                </button>
              </div>
            </form>
          </section>

          {/* DataTable Demo Section */}
          <section className="bg-white rounded-lg shadow-md p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
              <span className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center mr-3">
                📊
              </span>
              DataTable Component Demo
            </h2>
            
            <div className="mb-4 p-4 bg-blue-50 rounded-lg">
              <h3 className="font-semibold text-blue-900 mb-2">Features Demonstrated:</h3>
              <ul className="text-sm text-blue-800 space-y-1">
                <li>• <strong>Sorting:</strong> Click column headers to sort (ID, Name, Email, Role, Status, Join Date, Last Login)</li>
                <li>• <strong>Global Search:</strong> Use the search bar to filter across all columns</li>
                <li>• <strong>Column Filtering:</strong> Use individual column filters for specific searches</li>
                <li>• <strong>Pagination:</strong> Navigate through pages of data (10 items per page)</li>
                <li>• <strong>Custom Rendering:</strong> Styled status badges, avatars, and interactive links</li>
                <li>• <strong>Row Interaction:</strong> Click any row to see user details</li>
              </ul>
            </div>
            
            <DataTable
              columns={columns}
              data={sampleUsers}
              onRowClick={handleRowClick}
              pageSize={8}
              showPagination={true}
              showSearch={true}
              emptyText="No users found matching your criteria"
            />
          </section>

          {/* Features Summary */}
          <section className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
              Component Features Summary
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-blue-900 flex items-center">
                  <span className="w-6 h-6 bg-blue-500 rounded-full text-white text-sm flex items-center justify-center mr-2">
                    1
                  </span>
                  InputField Component
                </h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Real-time validation with custom rules</li>
                  <li>• Multiple input types (text, email, password, tel, url, number)</li>
                  <li>• Visual feedback (focus states, error styling)</li>
                  <li>• Character counting for limited fields</li>
                  <li>• Accessibility features (proper labeling, ARIA)</li>
                  <li>• Responsive design</li>
                </ul>
              </div>
              
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-green-900 flex items-center">
                  <span className="w-6 h-6 bg-green-500 rounded-full text-white text-sm flex items-center justify-center mr-2">
                    2
                  </span>
                  DataTable Component
                </h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Sorting with visual indicators</li>
                  <li>• Global and column-specific filtering</li>
                  <li>• Pagination with page navigation</li>
                  <li>• Custom cell rendering</li>
                  <li>• Loading and empty states</li>
                  <li>• Row click handlers</li>
                  <li>• Responsive table design</li>
                </ul>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

export default App;