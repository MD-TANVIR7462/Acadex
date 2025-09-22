import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { UserCheck, Search, Filter, Plus, Edit, Trash2, Mail, Phone, Calendar } from 'lucide-react';

interface FacultyMember {
  id: string;
  employeeId: string;
  name: string;
  email: string;
  phone: string;
  department: string;
  position: string;
  specialization: string;
  joinDate: string;
  salary: number;
  coursesTeaching: number;
  status: 'active' | 'inactive' | 'sabbatical';
  avatar: string;
}

const mockFaculty: FacultyMember[] = [
  {
    id: '1',
    employeeId: 'FAC001',
    name: 'Dr. Alice Johnson',
    email: 'alice.johnson@university.edu',
    phone: '+1 (555) 123-4567',
    department: 'Computer Science',
    position: 'Professor',
    specialization: 'Artificial Intelligence',
    joinDate: '2018-08-15',
    salary: 85000,
    coursesTeaching: 3,
    status: 'active',
    avatar: 'https://images.pexels.com/photos/3760263/pexels-photo-3760263.jpeg?w=100&h=100&fit=crop&crop=face'
  },
  {
    id: '2',
    employeeId: 'FAC002',
    name: 'Prof. Bob Smith',
    email: 'bob.smith@university.edu',
    phone: '+1 (555) 234-5678',
    department: 'Mathematics',
    position: 'Associate Professor',
    specialization: 'Applied Mathematics',
    joinDate: '2015-01-10',
    salary: 75000,
    coursesTeaching: 4,
    status: 'active',
    avatar: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?w=100&h=100&fit=crop&crop=face'
  },
  {
    id: '3',
    employeeId: 'FAC003',
    name: 'Dr. Carol Davis',
    email: 'carol.davis@university.edu',
    phone: '+1 (555) 345-6789',
    department: 'Physics',
    position: 'Assistant Professor',
    specialization: 'Quantum Mechanics',
    joinDate: '2020-09-01',
    salary: 68000,
    coursesTeaching: 2,
    status: 'active',
    avatar: 'https://images.pexels.com/photos/3992656/pexels-photo-3992656.jpeg?w=100&h=100&fit=crop&crop=face'
  },
  {
    id: '4',
    employeeId: 'FAC004',
    name: 'Prof. David Wilson',
    email: 'david.wilson@university.edu',
    phone: '+1 (555) 456-7890',
    department: 'Engineering',
    position: 'Professor',
    specialization: 'Mechanical Engineering',
    joinDate: '2012-03-20',
    salary: 90000,
    coursesTeaching: 3,
    status: 'sabbatical',
    avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?w=100&h=100&fit=crop&crop=face'
  }
];

export default function Faculty() {
  const [faculty, setFaculty] = useState<FacultyMember[]>(mockFaculty);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('');
  const [selectedPosition, setSelectedPosition] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedFaculty, setSelectedFaculty] = useState<string[]>([]);

  const departments = ['Computer Science', 'Mathematics', 'Physics', 'Engineering', 'Chemistry'];
  const positions = ['Professor', 'Associate Professor', 'Assistant Professor', 'Lecturer'];

  const filteredFaculty = faculty.filter(member => {
    const matchesSearch = member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         member.employeeId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         member.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         member.specialization.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDepartment = !selectedDepartment || member.department === selectedDepartment;
    const matchesPosition = !selectedPosition || member.position === selectedPosition;
    
    return matchesSearch && matchesDepartment && matchesPosition;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800';
      case 'inactive':
        return 'bg-red-100 text-red-800';
      case 'sabbatical':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const formatSalary = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0
    }).format(amount);
  };

  const handleSelectFaculty = (facultyId: string) => {
    setSelectedFaculty(prev => 
      prev.includes(facultyId) 
        ? prev.filter(id => id !== facultyId)
        : [...prev, facultyId]
    );
  };

  const handleSelectAll = () => {
    if (selectedFaculty.length === filteredFaculty.length) {
      setSelectedFaculty([]);
    } else {
      setSelectedFaculty(filteredFaculty.map(member => member.id));
    }
  };

  const totalSalary = faculty.reduce((sum, member) => sum + member.salary, 0);
  const averageSalary = totalSalary / faculty.length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Faculty</h1>
          <p className="text-gray-600 mt-1">Manage faculty members and their information</p>
        </div>
        <div className="flex items-center space-x-3">
          <button className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 transition-colors">
            Generate Report
          </button>
          <button className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
            <Plus className="h-4 w-4 mr-2" />
            Add Faculty
          </button>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
        >
          <div className="flex items-center">
            <div className="p-3 rounded-lg bg-blue-100">
              <UserCheck className="h-8 w-8 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Faculty</p>
              <p className="text-3xl font-bold text-gray-900">{faculty.length}</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
        >
          <div className="flex items-center">
            <div className="p-3 rounded-lg bg-emerald-100">
              <UserCheck className="h-8 w-8 text-emerald-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Active Faculty</p>
              <p className="text-3xl font-bold text-gray-900">
                {faculty.filter(f => f.status === 'active').length}
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
        >
          <div className="flex items-center">
            <div className="p-3 rounded-lg bg-purple-100">
              <Calendar className="h-8 w-8 text-purple-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Avg. Salary</p>
              <p className="text-3xl font-bold text-gray-900">{formatSalary(averageSalary)}</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
        >
          <div className="flex items-center">
            <div className="p-3 rounded-lg bg-orange-100">
              <UserCheck className="h-8 w-8 text-orange-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">On Sabbatical</p>
              <p className="text-3xl font-bold text-gray-900">
                {faculty.filter(f => f.status === 'sabbatical').length}
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex-1 max-w-md">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search faculty..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
          
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 transition-colors ml-4"
          >
            <Filter className="h-4 w-4 mr-2" />
            Filters
          </button>
        </div>

        {showFilters && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-gray-200"
          >
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Department</label>
              <select
                value={selectedDepartment}
                onChange={(e) => setSelectedDepartment(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">All Departments</option>
                {departments.map(dept => (
                  <option key={dept} value={dept}>{dept}</option>
                ))}
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Position</label>
              <select
                value={selectedPosition}
                onChange={(e) => setSelectedPosition(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">All Positions</option>
                {positions.map(position => (
                  <option key={position} value={position}>{position}</option>
                ))}
              </select>
            </div>

            <div className="flex items-end">
              <button
                onClick={() => {
                  setSelectedDepartment('');
                  setSelectedPosition('');
                }}
                className="px-4 py-2 text-sm text-gray-600 hover:text-gray-900 transition-colors"
              >
                Clear Filters
              </button>
            </div>
          </motion.div>
        )}
      </div>

      {/* Faculty Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredFaculty.map((member, index) => (
          <motion.div
            key={member.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center">
                <img
                  className="h-12 w-12 rounded-full"
                  src={member.avatar}
                  alt={member.name}
                />
                <div className="ml-4">
                  <h3 className="text-lg font-semibold text-gray-900">{member.name}</h3>
                  <p className="text-sm text-gray-500">{member.employeeId}</p>
                </div>
              </div>
              <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(member.status)}`}>
                {member.status}
              </span>
            </div>

            <div className="space-y-3">
              <div className="flex items-center text-sm text-gray-600">
                <Mail className="h-4 w-4 mr-2 flex-shrink-0" />
                <span className="truncate">{member.email}</span>
              </div>
              <div className="flex items-center text-sm text-gray-600">
                <Phone className="h-4 w-4 mr-2 flex-shrink-0" />
                <span>{member.phone}</span>
              </div>
              <div className="flex items-center text-sm text-gray-600">
                <UserCheck className="h-4 w-4 mr-2 flex-shrink-0" />
                <span>{member.position}</span>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-gray-200">
              <div className="grid grid-cols-2 gap-4 text-center">
                <div>
                  <div className="text-lg font-bold text-blue-600">{member.coursesTeaching}</div>
                  <div className="text-xs text-gray-500">Courses</div>
                </div>
                <div>
                  <div className="text-lg font-bold text-green-600">{formatSalary(member.salary)}</div>
                  <div className="text-xs text-gray-500">Salary</div>
                </div>
              </div>
            </div>

            <div className="mt-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Department:</span>
                <span className="font-medium text-gray-900">{member.department}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Specialization:</span>
                <span className="font-medium text-gray-900 text-right">{member.specialization}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Join Date:</span>
                <span className="font-medium text-gray-900">
                  {new Date(member.joinDate).toLocaleDateString()}
                </span>
              </div>
            </div>

            <div className="mt-6 flex space-x-2">
              <button className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium">
                View Profile
              </button>
              <button className="flex-1 border border-gray-300 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium">
                Edit
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {filteredFaculty.length === 0 && (
        <div className="text-center py-12">
          <UserCheck className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <div className="text-gray-500 mb-2">No faculty members found</div>
          <div className="text-sm text-gray-400">Try adjusting your search or filter criteria</div>
        </div>
      )}
    </div>
  );
}