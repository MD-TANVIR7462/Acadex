import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Bell, Plus, Send, Users, Filter } from 'lucide-react';

interface NotificationItem {
  id: string;
  title: string;
  message: string;
  type: 'announcement' | 'alert' | 'reminder' | 'emergency';
  recipients: 'all' | 'students' | 'faculty' | 'staff';
  createdBy: string;
  createdAt: string;
  status: 'draft' | 'sent' | 'scheduled';
  readCount?: number;
  totalRecipients?: number;
}

const mockNotifications: NotificationItem[] = [
  {
    id: '1',
    title: 'Mid-term Examination Schedule',
    message: 'The mid-term examinations will be held from February 15-22, 2025. Please check your individual schedules.',
    type: 'announcement',
    recipients: 'students',
    createdBy: 'Registrar Office',
    createdAt: '2025-01-15T10:00:00Z',
    status: 'sent',
    readCount: 1240,
    totalRecipients: 2847
  },
  {
    id: '2',
    title: 'Faculty Meeting Reminder',
    message: 'Monthly faculty meeting scheduled for January 20, 2025, at 2:00 PM in Conference Hall A.',
    type: 'reminder',
    recipients: 'faculty',
    createdBy: 'Admin Office',
    createdAt: '2025-01-14T09:30:00Z',
    status: 'sent',
    readCount: 78,
    totalRecipients: 89
  },
  {
    id: '3',
    title: 'Library Maintenance',
    message: 'The library will be closed for maintenance on January 25-26, 2025. Online resources will remain available.',
    type: 'alert',
    recipients: 'all',
    createdBy: 'Library Staff',
    createdAt: '2025-01-13T16:45:00Z',
    status: 'sent',
    readCount: 2156,
    totalRecipients: 3124
  },
  {
    id: '4',
    title: 'Emergency Drill Notice',
    message: 'Emergency evacuation drill will be conducted on January 30, 2025, at 11:00 AM. All personnel must participate.',
    type: 'emergency',
    recipients: 'all',
    createdBy: 'Safety Committee',
    createdAt: '2025-01-12T08:00:00Z',
    status: 'scheduled',
    totalRecipients: 3124
  }
];

export default function Notifications() {
  const [notifications, setNotifications] = useState<NotificationItem[]>(mockNotifications);
  const [selectedType, setSelectedType] = useState('');
  const [selectedRecipients, setSelectedRecipients] = useState('');
  const [showComposeModal, setShowComposeModal] = useState(false);

  const types = ['announcement', 'alert', 'reminder', 'emergency'];
  const recipientTypes = ['all', 'students', 'faculty', 'staff'];

  const filteredNotifications = notifications.filter(notification => {
    const matchesType = !selectedType || notification.type === selectedType;
    const matchesRecipients = !selectedRecipients || notification.recipients === selectedRecipients;
    return matchesType && matchesRecipients;
  });

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'announcement':
        return 'bg-blue-100 text-blue-800';
      case 'alert':
        return 'bg-yellow-100 text-yellow-800';
      case 'reminder':
        return 'bg-green-100 text-green-800';
      case 'emergency':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'sent':
        return 'bg-green-100 text-green-800';
      case 'draft':
        return 'bg-gray-100 text-gray-800';
      case 'scheduled':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const calculateStats = () => {
    const total = notifications.length;
    const sent = notifications.filter(n => n.status === 'sent').length;
    const scheduled = notifications.filter(n => n.status === 'scheduled').length;
    const drafts = notifications.filter(n => n.status === 'draft').length;
    
    return { total, sent, scheduled, drafts };
  };

  const stats = calculateStats();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Notifications</h1>
          <p className="text-gray-600 mt-1">Manage and send notifications to users</p>
        </div>
        <button 
          onClick={() => setShowComposeModal(true)}
          className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus className="h-4 w-4 mr-2" />
          Compose
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
        >
          <div className="flex items-center">
            <div className="p-3 rounded-lg bg-blue-100">
              <Bell className="h-8 w-8 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Notifications</p>
              <p className="text-3xl font-bold text-gray-900">{stats.total}</p>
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
              <Send className="h-8 w-8 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Sent</p>
              <p className="text-3xl font-bold text-gray-900">{stats.sent}</p>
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
            <div className="p-3 rounded-lg bg-blue-100">
              <Bell className="h-8 w-8 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Scheduled</p>
              <p className="text-3xl font-bold text-gray-900">{stats.scheduled}</p>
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
            <div className="p-3 rounded-lg bg-gray-100">
              <Users className="h-8 w-8 text-gray-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Drafts</p>
              <p className="text-3xl font-bold text-gray-900">{stats.drafts}</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Type</label>
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">All Types</option>
              {types.map(type => (
                <option key={type} value={type} className="capitalize">{type}</option>
              ))}
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Recipients</label>
            <select
              value={selectedRecipients}
              onChange={(e) => setSelectedRecipients(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">All Recipients</option>
              {recipientTypes.map(recipient => (
                <option key={recipient} value={recipient} className="capitalize">{recipient}</option>
              ))}
            </select>
          </div>

          <div className="flex items-end">
            <button
              onClick={() => {
                setSelectedType('');
                setSelectedRecipients('');
              }}
              className="px-4 py-2 text-sm text-gray-600 hover:text-gray-900 transition-colors"
            >
              Clear Filters
            </button>
          </div>
        </div>
      </div>

      {/* Notifications List */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="divide-y divide-gray-200">
          {filteredNotifications.map((notification, index) => (
            <motion.div
              key={notification.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="p-6 hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center mb-2">
                    <h3 className="text-lg font-semibold text-gray-900 mr-3">
                      {notification.title}
                    </h3>
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full capitalize mr-2 ${getTypeColor(notification.type)}`}>
                      {notification.type}
                    </span>
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full capitalize ${getStatusColor(notification.status)}`}>
                      {notification.status}
                    </span>
                  </div>
                  
                  <p className="text-gray-600 mb-3 leading-relaxed">
                    {notification.message}
                  </p>
                  
                  <div className="flex items-center text-sm text-gray-500 space-x-4">
                    <span>By: {notification.createdBy}</span>
                    <span>Recipients: {notification.recipients}</span>
                    <span>
                      {new Date(notification.createdAt).toLocaleDateString()}
                    </span>
                    {notification.status === 'sent' && notification.readCount && (
                      <span>
                        Read: {notification.readCount}/{notification.totalRecipients}
                      </span>
                    )}
                  </div>
                </div>
                
                <div className="flex items-center space-x-2 ml-4">
                  <button className="text-blue-600 hover:text-blue-900 transition-colors text-sm">
                    View
                  </button>
                  {notification.status === 'draft' && (
                    <button className="text-green-600 hover:text-green-900 transition-colors text-sm">
                      Send
                    </button>
                  )}
                  <button className="text-gray-600 hover:text-gray-900 transition-colors text-sm">
                    Edit
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredNotifications.length === 0 && (
          <div className="text-center py-12">
            <Bell className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <div className="text-gray-500 mb-2">No notifications found</div>
            <div className="text-sm text-gray-400">Try adjusting your filter criteria</div>
          </div>
        )}
      </div>
    </div>
  );
}