import React from 'react';
import { motion } from 'framer-motion';
import { FileText, Download, BarChart3, PieChart, TrendingUp } from 'lucide-react';

export default function Reports() {
  const reportTypes = [
    {
      id: 'student-enrollment',
      title: 'Student Enrollment Report',
      description: 'Comprehensive report on student enrollment statistics',
      icon: BarChart3,
      color: 'bg-blue-100 text-blue-600'
    },
    {
      id: 'financial-summary',
      title: 'Financial Summary',
      description: 'Monthly and yearly financial reports',
      icon: TrendingUp,
      color: 'bg-green-100 text-green-600'
    },
    {
      id: 'academic-performance',
      title: 'Academic Performance',
      description: 'Student grades and performance analytics',
      icon: PieChart,
      color: 'bg-purple-100 text-purple-600'
    },
    {
      id: 'attendance-report',
      title: 'Attendance Report',
      description: 'Student and faculty attendance statistics',
      icon: FileText,
      color: 'bg-orange-100 text-orange-600'
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Reports</h1>
          <p className="text-gray-600 mt-1">Generate and download various reports</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {reportTypes.map((report, index) => {
          const Icon = report.icon;
          return (
            <motion.div
              key={report.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`p-3 rounded-lg ${report.color}`}>
                  <Icon className="h-8 w-8" />
                </div>
                <button className="inline-flex items-center px-3 py-1 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm">
                  <Download className="h-4 w-4 mr-1" />
                  Generate
                </button>
              </div>
              
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {report.title}
              </h3>
              
              <p className="text-gray-600 mb-4">
                {report.description}
              </p>
              
              <div className="space-y-2">
                <button className="w-full text-left px-3 py-2 text-sm text-blue-600 hover:bg-blue-50 rounded transition-colors">
                  Download PDF
                </button>
                <button className="w-full text-left px-3 py-2 text-sm text-blue-600 hover:bg-blue-50 rounded transition-colors">
                  Download CSV
                </button>
                <button className="w-full text-left px-3 py-2 text-sm text-blue-600 hover:bg-blue-50 rounded transition-colors">
                  View Online
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center">
        <FileText className="h-16 w-16 text-gray-400 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-900 mb-2">Advanced Reporting System</h3>
        <p className="text-gray-500">
          Full reporting capabilities with customizable filters, date ranges, and export options
          will be implemented here with interactive charts and detailed analytics.
        </p>
      </div>
    </div>
  );
}