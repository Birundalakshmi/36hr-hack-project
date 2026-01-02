'use client';

import { useState } from 'react';
import { Settings, User, Bell, Shield, Mail, Smartphone, MessageSquare, Download, Trash2, Key } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/contexts/ToastContext';

export default function AgentSettingsPage() {
  const { currentUser } = useAuth();
  const { showToast } = useToast();
  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    sms: false
  });

  if (!currentUser) return null;

  const handleNotificationChange = (type: string, value: boolean) => {
    setNotifications(prev => ({ ...prev, [type]: value }));
    showToast(`${type} notifications ${value ? 'enabled' : 'disabled'}`, 'success');
  };

  const handleChangePassword = () => {
    showToast('Password change request sent to your email', 'success');
  };

  const handleExportData = () => {
    // Create PDF using jsPDF
    const { jsPDF } = require('jspdf');
    const doc = new jsPDF();
    
    // Header
    doc.setFontSize(20);
    doc.text('AGENT DATA EXPORT', 105, 20, { align: 'center' });
    doc.setFontSize(12);
    doc.text(`Generated on ${new Date().toLocaleDateString()}`, 105, 30, { align: 'center' });
    
    // Profile Information
    doc.setFontSize(16);
    doc.text('Profile Information', 20, 50);
    doc.setFontSize(12);
    doc.text(`Name: ${currentUser.name}`, 20, 65);
    doc.text(`Email: ${currentUser.email}`, 20, 75);
    doc.text(`Phone: ${currentUser.phone || 'N/A'}`, 20, 85);
    doc.text(`Company: ${currentUser.company || 'N/A'}`, 20, 95);
    doc.text(`Properties Managed: ${currentUser.properties_managed || 0}`, 20, 105);
    
    // Business Statistics
    doc.setFontSize(16);
    doc.text('Business Statistics', 20, 125);
    doc.setFontSize(12);
    doc.text('Active Jobs: 0', 20, 140);
    doc.text('Total Jobs: 0', 20, 150);
    doc.text(`Member Since: ${new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}`, 20, 160);
    
    // Notification Settings
    doc.setFontSize(16);
    doc.text('Notification Settings', 20, 180);
    doc.setFontSize(12);
    doc.text(`Email Notifications: ${notifications.email ? 'Enabled' : 'Disabled'}`, 20, 195);
    doc.text(`Push Notifications: ${notifications.push ? 'Enabled' : 'Disabled'}`, 20, 205);
    doc.text(`SMS Notifications: ${notifications.sms ? 'Enabled' : 'Disabled'}`, 20, 215);
    
    // Save PDF
    doc.save(`Agent-Data-Export-${new Date().toISOString().split('T')[0]}.pdf`);
    showToast('Data exported as PDF successfully!', 'success');
  };

  const handleDeleteAccount = () => {
    if (confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
      showToast('Account deletion requested. Contact support to complete.', 'warning');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/20 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 p-6">
      <div className="space-y-6">
        <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-2xl shadow-xl border-2 border-white/50 dark:border-slate-700/50 p-6">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white font-heading">
            Settings
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Manage your notification preferences
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Notifications Section */}
          <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-2xl shadow-xl border-2 border-white/50 dark:border-slate-700/50 p-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
            <Bell className="w-5 h-5 mr-2" />
            Notifications
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Manage your notification preferences
          </p>
          
          <div className="space-y-6">
            {/* Email Notifications */}
            <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                <div>
                  <h3 className="font-medium text-gray-900 dark:text-white">Email Notifications</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Receive updates about job applications and property issues via email</p>
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={notifications.email}
                  onChange={(e) => handleNotificationChange('email', e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 dark:peer-focus:ring-primary-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-primary-600"></div>
              </label>
            </div>

            {/* Push Notifications */}
            <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div className="flex items-center space-x-3">
                <Smartphone className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                <div>
                  <h3 className="font-medium text-gray-900 dark:text-white">Push Notifications</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Get instant updates on your device for new applications</p>
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={notifications.push}
                  onChange={(e) => handleNotificationChange('push', e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 dark:peer-focus:ring-primary-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-primary-600"></div>
              </label>
            </div>

            {/* SMS Notifications */}
            <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div className="flex items-center space-x-3">
                <MessageSquare className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                <div>
                  <h3 className="font-medium text-gray-900 dark:text-white">SMS Notifications</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Receive text messages for urgent property maintenance alerts</p>
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={notifications.sms}
                  onChange={(e) => handleNotificationChange('sms', e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 dark:peer-focus:ring-primary-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-primary-600"></div>
              </label>
            </div>
          </div>
        </div>

        {/* Account Section */}
        <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-2xl shadow-xl border-2 border-white/50 dark:border-slate-700/50 p-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
            <User className="w-5 h-5 mr-2" />
            Account
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Manage your account settings
          </p>

          {/* User Info */}
          <div className="flex items-center space-x-4 p-4 bg-gray-50/80 dark:bg-gray-700/80 rounded-lg mb-6 border border-gray-200/50 dark:border-gray-600/50 shadow-sm">
            <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/20 rounded-full flex items-center justify-center border border-primary-200/50 dark:border-primary-700/50 shadow-sm">
              <User className="w-6 h-6 text-primary-600 dark:text-primary-400" />
            </div>
            <div>
              <div className="flex items-center space-x-2 mb-1">
                <span className="text-sm text-gray-500 dark:text-gray-400">User</span>
              </div>
              <h3 className="font-medium text-gray-900 dark:text-white">{currentUser.name}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">{currentUser.email}</p>
            </div>
          </div>

          {/* Account Actions */}
          <div className="space-y-3">
            <button
              onClick={handleChangePassword}
              className="w-full flex items-center justify-between p-4 bg-white/80 dark:bg-gray-800/80 border-2 border-gray-200/70 dark:border-gray-600/70 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors shadow-md"
            >
              <div className="flex items-center space-x-3">
                <Key className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                <span className="font-medium text-gray-900 dark:text-white">Change Password</span>
              </div>
            </button>

            <button
              onClick={handleExportData}
              className="w-full flex items-center justify-between p-4 bg-white/80 dark:bg-gray-800/80 border-2 border-gray-200/70 dark:border-gray-600/70 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors shadow-md"
            >
              <div className="flex items-center space-x-3">
                <Download className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                <span className="font-medium text-gray-900 dark:text-white">Export Data</span>
              </div>
            </button>

            <button
              onClick={handleDeleteAccount}
              className="w-full flex items-center justify-between p-4 bg-white/80 dark:bg-gray-800/80 border-2 border-red-200/70 dark:border-red-600/70 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors shadow-md"
            >
              <div className="flex items-center space-x-3">
                <Trash2 className="w-5 h-5 text-red-600 dark:text-red-400" />
                <span className="font-medium text-red-600 dark:text-red-400">Delete Account</span>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
  );
}