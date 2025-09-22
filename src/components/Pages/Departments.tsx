import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Building2, Users, BookOpen, UserCheck, Plus, Edit, Trash2 } from 'lucide-react';

interface Department {
  id: string;
  name: string;
  code: string;
  head: string;
  totalStudents: number;
  totalFaculty: number;
  totalCourses: number;
  establishedYear: number;
  description: string;
  budget: number;
}

const mockDepartments: Department[] = [
  {
    id: '1',
    name: 'Computer Science',
    code: 'CS',
    head: 'Dr. Alice Johnson',
    totalStudents: 450,
    totalFaculty: 25,
    totalCourses: 45,
    establishedYear: 1985,
    description: 'Leading department in computer science education and research',
    budget: 2500000
  },
  {
    id: '2',
    name: 'Mathematics',
    code: 'MATH',
    head: 'Prof. Bob Smith',
    totalStudents: 280,
    totalFaculty: 18,
    totalCourses: 32,
    establishedYear: 1970,
    description: 'Excellence in mathematical sciences and applied mathematics',
    budget: 1800000
  },
  {
    id: '3',
    name: 'Physics',
    code: 'PHYS',
    head: 'Dr. Carol Davis',
    totalStudents: 220,
    totalFaculty: 15,
    totalCourses: 28,
    establishedYear: 1978,
    description: 'Advanced research in theoretical and experimental physics',
    budget: 2200000
  },
  {
    id: '4',
    name: 'Engineering',
    code: 'ENG',
    head: 'Prof. David Wilson',
    totalStudents: 680,
    totalFaculty: 35,
    totalCourses: 58,
    establishedYear: 1982,
    description: 'Comprehensive engineering programs with industry partnerships',
    budget: 3200000
  }
];

export default function Departments() {
  const [departments, setDepartments] = useState<Department[]>(mockDepartments);
  const [selectedDepartment, setSelectedDepartment] = useState<Department | null>(null);
  const [showModal, setShowModal] = useState(false);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0
    }).format(amount);
  };

  const totalStudents = departments.reduce((sum, dept) => sum + dept.totalStudents, 0);
  const totalFaculty = departments.reduce((sum, dept) => sum + dept.totalFaculty, 0);
  const totalCourses = departments.reduce((sum, dept) => sum + dept.totalCourses, 0);
  const totalBudget = departments.reduce((sum, dept) => sum + dept.budget, 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Departments</h1>
          <p className="text-gray-600 mt-1">Manage university departments and their resources</p>
        </div>
        <button 
          onClick={() => setShowModal(true)}
          className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus className="h-4 w-4 mr-2" />
          Add Department
        </button>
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
              <Building2 className="h-8 w-8 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Departments</p>
              <p className="text-3xl font-bold text-gray-900">{departments.length}</p>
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
              <Users className="h-8 w-8 text-emerald-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Students</p>
              <p className="text-3xl font-bold text-gray-900">{totalStudents.toLocaleString()}</p>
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
              <UserCheck className="h-8 w-8 text-purple-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Faculty</p>
              <p className="text-3xl font-bold text-gray-900">{totalFaculty}</p>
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
              <BookOpen className="h-8 w-8 text-orange-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Courses</p>
              <p className="text-3xl font-bold text-gray-900">{totalCourses}</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Departments Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {departments.map((department, index) => (
          <motion.div
            key={department.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center">
                <div className="p-3 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl">
                  <Building2 className="h-8 w-8 text-white" />
                </div>
                <div className="ml-4">
                  <h3 className="text-xl font-bold text-gray-900">{department.name}</h3>
                  <p className="text-sm text-gray-500">Code: {department.code}</p>
                </div>
              </div>
              <div className="flex space-x-2">
                <button className="p-2 text-gray-400 hover:text-blue-600 transition-colors">
                  <Edit className="h-4 w-4" />
                </button>
                <button className="p-2 text-gray-400 hover:text-red-600 transition-colors">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>

            <p className="text-gray-600 text-sm mb-4">{department.description}</p>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="text-center p-3 bg-gray-50 rounded-lg">
                <div className="text-2xl font-bold text-blue-600">{department.totalStudents}</div>
                <div className="text-xs text-gray-500">Students</div>
              </div>
              <div className="text-center p-3 bg-gray-50 rounded-lg">
                <div className="text-2xl font-bold text-emerald-600">{department.totalFaculty}</div>
                <div className="text-xs text-gray-500">Faculty</div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Department Head:</span>
                <span className="font-medium text-gray-900">{department.head}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Courses Offered:</span>
                <span className="font-medium text-gray-900">{department.totalCourses}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Established:</span>
                <span className="font-medium text-gray-900">{department.establishedYear}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Annual Budget:</span>
                <span className="font-medium text-gray-900">{formatCurrency(department.budget)}</span>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-gray-200">
              <button 
                onClick={() => setSelectedDepartment(department)}
                className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors font-medium"
              >
                View Details
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Department Details Modal */}
      {selectedDepartment && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
          onClick={() => setSelectedDepartment(null)}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center">
                  <div className="p-3 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl">
                    <Building2 className="h-8 w-8 text-white" />
                  </div>
                  <div className="ml-4">
                    <h2 className="text-2xl font-bold text-gray-900">{selectedDepartment.name}</h2>
                    <p className="text-gray-500">Department Code: {selectedDepartment.code}</p>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedDepartment(null)}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  ×
                </button>
              </div>

              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Overview</h3>
                  <p className="text-gray-600">{selectedDepartment.description}</p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center p-4 bg-blue-50 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">{selectedDepartment.totalStudents}</div>
                    <div className="text-sm text-gray-600">Total Students</div>
                  </div>
                  <div className="text-center p-4 bg-emerald-50 rounded-lg">
                    <div className="text-2xl font-bold text-emerald-600">{selectedDepartment.totalFaculty}</div>
                    <div className="text-sm text-gray-600">Faculty Members</div>
                  </div>
                  <div className="text-center p-4 bg-purple-50 rounded-lg">
                    <div className="text-2xl font-bold text-purple-600">{selectedDepartment.totalCourses}</div>
                    <div className="text-sm text-gray-600">Courses Offered</div>
                  </div>
                  <div className="text-center p-4 bg-orange-50 rounded-lg">
                    <div className="text-2xl font-bold text-orange-600">{selectedDepartment.establishedYear}</div>
                    <div className="text-sm text-gray-600">Established</div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">Department Information</h4>
                    <dl className="space-y-2">
                      <div className="flex justify-between">
                        <dt className="text-sm text-gray-600">Department Head:</dt>
                        <dd className="text-sm font-medium text-gray-900">{selectedDepartment.head}</dd>
                      </div>
                      <div className="flex justify-between">
                        <dt className="text-sm text-gray-600">Annual Budget:</dt>
                        <dd className="text-sm font-medium text-gray-900">{formatCurrency(selectedDepartment.budget)}</dd>
                      </div>
                    </dl>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">Quick Actions</h4>
                    <div className="space-y-2">
                      <button className="w-full text-left px-3 py-2 text-sm text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                        View Students
                      </button>
                      <button className="w-full text-left px-3 py-2 text-sm text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                        View Faculty
                      </button>
                      <button className="w-full text-left px-3 py-2 text-sm text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                        View Courses
                      </button>
                      <button className="w-full text-left px-3 py-2 text-sm text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                        Generate Report
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}