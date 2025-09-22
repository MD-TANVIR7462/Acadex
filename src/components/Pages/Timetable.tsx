import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, Upload, Download, Edit, Plus } from 'lucide-react';

interface TimeSlot {
  id: string;
  time: string;
  monday?: ClassInfo;
  tuesday?: ClassInfo;
  wednesday?: ClassInfo;
  thursday?: ClassInfo;
  friday?: ClassInfo;
  saturday?: ClassInfo;
}

interface ClassInfo {
  courseCode: string;
  courseName: string;
  instructor: string;
  room: string;
  type: 'lecture' | 'lab' | 'tutorial';
}

const mockTimetable: TimeSlot[] = [
  {
    id: '1',
    time: '09:00 - 10:00',
    monday: {
      courseCode: 'CS101',
      courseName: 'Introduction to Programming',
      instructor: 'Dr. Alice Johnson',
      room: 'Room 101',
      type: 'lecture'
    },
    wednesday: {
      courseCode: 'CS101',
      courseName: 'Introduction to Programming',
      instructor: 'Dr. Alice Johnson',
      room: 'Room 101',
      type: 'lecture'
    },
    friday: {
      courseCode: 'CS101',
      courseName: 'Introduction to Programming',
      instructor: 'Dr. Alice Johnson',
      room: 'Room 101',
      type: 'lecture'
    }
  },
  {
    id: '2',
    time: '10:00 - 11:00',
    tuesday: {
      courseCode: 'MATH201',
      courseName: 'Calculus II',
      instructor: 'Prof. Bob Smith',
      room: 'Room 205',
      type: 'lecture'
    },
    thursday: {
      courseCode: 'MATH201',
      courseName: 'Calculus II',
      instructor: 'Prof. Bob Smith',
      room: 'Room 205',
      type: 'lecture'
    }
  },
  {
    id: '3',
    time: '11:00 - 12:00',
    monday: {
      courseCode: 'PHYS101',
      courseName: 'General Physics I',
      instructor: 'Dr. Carol Davis',
      room: 'Room 301',
      type: 'lecture'
    },
    wednesday: {
      courseCode: 'PHYS101',
      courseName: 'General Physics I',
      instructor: 'Dr. Carol Davis',
      room: 'Room 301',
      type: 'lecture'
    },
    friday: {
      courseCode: 'PHYS101',
      courseName: 'General Physics I',
      instructor: 'Dr. Carol Davis',
      room: 'Room 301',
      type: 'lecture'
    }
  },
  {
    id: '4',
    time: '14:00 - 16:00',
    tuesday: {
      courseCode: 'CS101',
      courseName: 'Programming Lab',
      instructor: 'Dr. Alice Johnson',
      room: 'Lab 1',
      type: 'lab'
    },
    thursday: {
      courseCode: 'PHYS101',
      courseName: 'Physics Lab',
      instructor: 'Dr. Carol Davis',
      room: 'Lab 3',
      type: 'lab'
    }
  }
];

const days = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'] as const;
const dayLabels = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

export default function Timetable() {
  const [timetable, setTimetable] = useState<TimeSlot[]>(mockTimetable);
  const [selectedSemester, setSelectedSemester] = useState('Fall 2024');
  const [selectedDepartment, setSelectedDepartment] = useState('');
  const [viewMode, setViewMode] = useState<'student' | 'faculty'>('student');

  const getClassTypeColor = (type: string) => {
    switch (type) {
      case 'lecture':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'lab':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'tutorial':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const departments = ['Computer Science', 'Mathematics', 'Physics', 'Engineering'];
  const semesters = ['Fall 2024', 'Spring 2025', 'Summer 2025'];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Timetable</h1>
          <p className="text-gray-600 mt-1">Manage class schedules and routines</p>
        </div>
        <div className="flex items-center space-x-3">
          <button className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 transition-colors">
            <Upload className="h-4 w-4 mr-2" />
            Import
          </button>
          <button className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 transition-colors">
            <Download className="h-4 w-4 mr-2" />
            Export
          </button>
          <button className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
            <Plus className="h-4 w-4 mr-2" />
            Add Class
          </button>
        </div>
      </div>

      {/* Controls */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Semester</label>
            <select
              value={selectedSemester}
              onChange={(e) => setSelectedSemester(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {semesters.map(semester => (
                <option key={semester} value={semester}>{semester}</option>
              ))}
            </select>
          </div>
          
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
            <label className="block text-sm font-medium text-gray-700 mb-2">View Mode</label>
            <div className="flex rounded-lg border border-gray-300 overflow-hidden">
              <button
                onClick={() => setViewMode('student')}
                className={`px-4 py-2 text-sm font-medium flex-1 ${
                  viewMode === 'student' 
                    ? 'bg-blue-600 text-white' 
                    : 'bg-white text-gray-700 hover:bg-gray-50'
                } transition-colors`}
              >
                Student
              </button>
              <button
                onClick={() => setViewMode('faculty')}
                className={`px-4 py-2 text-sm font-medium flex-1 ${
                  viewMode === 'faculty' 
                    ? 'bg-blue-600 text-white' 
                    : 'bg-white text-gray-700 hover:bg-gray-50'
                } transition-colors`}
              >
                Faculty
              </button>
            </div>
          </div>

          <div className="flex items-end">
            <button className="w-full bg-gray-100 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-200 transition-colors">
              <Calendar className="h-4 w-4 inline mr-2" />
              Today
            </button>
          </div>
        </div>
      </div>

      {/* Timetable Grid */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <div className="min-w-full">
            {/* Header */}
            <div className="grid grid-cols-7 bg-gray-50 border-b border-gray-200">
              <div className="p-4 font-medium text-gray-900 border-r border-gray-200">
                <Clock className="h-4 w-4 inline mr-2" />
                Time
              </div>
              {dayLabels.map((day) => (
                <div key={day} className="p-4 font-medium text-gray-900 text-center border-r border-gray-200 last:border-r-0">
                  {day}
                </div>
              ))}
            </div>

            {/* Time Slots */}
            <div className="divide-y divide-gray-200">
              {timetable.map((slot, index) => (
                <motion.div
                  key={slot.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="grid grid-cols-7 min-h-[80px]"
                >
                  <div className="p-4 border-r border-gray-200 flex items-center font-medium text-gray-700 bg-gray-50">
                    {slot.time}
                  </div>
                  {days.map((day) => (
                    <div key={day} className="p-2 border-r border-gray-200 last:border-r-0">
                      {slot[day] && (
                        <motion.div
                          whileHover={{ scale: 1.02 }}
                          className={`p-3 rounded-lg border cursor-pointer h-full ${getClassTypeColor(slot[day]!.type)}`}
                        >
                          <div className="text-sm font-medium mb-1">
                            {slot[day]!.courseCode}
                          </div>
                          <div className="text-xs text-gray-600 mb-1">
                            {slot[day]!.courseName}
                          </div>
                          <div className="text-xs text-gray-500 mb-1">
                            {slot[day]!.instructor}
                          </div>
                          <div className="text-xs text-gray-500 flex items-center justify-between">
                            <span>{slot[day]!.room}</span>
                            <span className="capitalize font-medium">
                              {slot[day]!.type}
                            </span>
                          </div>
                        </motion.div>
                      )}
                    </div>
                  ))}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Legend</h3>
        <div className="flex flex-wrap gap-4">
          <div className="flex items-center">
            <div className="w-4 h-4 bg-blue-100 border border-blue-200 rounded mr-2"></div>
            <span className="text-sm text-gray-600">Lecture</span>
          </div>
          <div className="flex items-center">
            <div className="w-4 h-4 bg-green-100 border border-green-200 rounded mr-2"></div>
            <span className="text-sm text-gray-600">Laboratory</span>
          </div>
          <div className="flex items-center">
            <div className="w-4 h-4 bg-purple-100 border border-purple-200 rounded mr-2"></div>
            <span className="text-sm text-gray-600">Tutorial</span>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
        >
          <div className="flex items-center">
            <div className="p-3 rounded-lg bg-blue-100">
              <Calendar className="h-8 w-8 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Classes</p>
              <p className="text-3xl font-bold text-gray-900">
                {timetable.reduce((count, slot) => {
                  return count + days.reduce((dayCount, day) => {
                    return dayCount + (slot[day] ? 1 : 0);
                  }, 0);
                }, 0)}
              </p>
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
            <div className="p-3 rounded-lg bg-green-100">
              <Clock className="h-8 w-8 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Weekly Hours</p>
              <p className="text-3xl font-bold text-gray-900">28</p>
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
              <Edit className="h-8 w-8 text-purple-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Last Updated</p>
              <p className="text-lg font-bold text-gray-900">Today</p>
              <p className="text-xs text-gray-500">2 hours ago</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}