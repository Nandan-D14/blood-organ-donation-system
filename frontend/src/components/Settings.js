import React, { useState } from 'react';
import { 
  CogIcon,
  BellIcon,
  ShieldCheckIcon,
  UserIcon,
  DatabaseIcon,
  ClockIcon,
  GlobeAltIcon,
  DevicePhoneMobileIcon,
  EnvelopeIcon,
  KeyIcon,
  EyeIcon,
  EyeSlashIcon,
  CheckIcon,
  XMarkIcon
} from '@heroicons/react/24/outline';

const Settings = () => {
  const [activeSection, setActiveSection] = useState('general');
  const [showPassword, setShowPassword] = useState(false);
  const [settings, setSettings] = useState({
    general: {
      systemName: 'Blood & Organ Donation System',
      timezone: 'UTC-5',
      language: 'English',
      dateFormat: 'MM/DD/YYYY'
    },
    notifications: {
      emailNotifications: true,
      smsNotifications: false,
      pushNotifications: true,
      criticalAlerts: true,
      donationReminders: true,
      matchingAlerts: true
    },
    security: {
      twoFactorAuth: false,
      sessionTimeout: 30,
      passwordExpiry: 90,
      loginAttempts: 5
    },
    system: {
      autoBackup: true,
      backupFrequency: 'daily',
      dataRetention: 365,
      maintenanceMode: false
    }
  });

  const sections = [
    { id: 'general', name: 'General', icon: CogIcon },
    { id: 'notifications', name: 'Notifications', icon: BellIcon },
    { id: 'security', name: 'Security', icon: ShieldCheckIcon },
    { id: 'users', name: 'User Management', icon: UserIcon },
    { id: 'system', name: 'System', icon: DatabaseIcon }
  ];

  const updateSetting = (section, key, value) => {
    setSettings(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [key]: value
      }
    }));
  };

  const SettingCard = ({ title, description, children }) => (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
        {description && <p className="text-sm text-gray-600 mt-1">{description}</p>}
      </div>
      {children}
    </div>
  );

  const ToggleSwitch = ({ enabled, onChange, label, description }) => (
    <div className="flex items-center justify-between py-3">
      <div>
        <div className="text-sm font-medium text-gray-900">{label}</div>
        {description && <div className="text-sm text-gray-500">{description}</div>}
      </div>
      <button
        onClick={() => onChange(!enabled)}
        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
          enabled ? 'bg-blue-600' : 'bg-gray-200'
        }`}
      >
        <span
          className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
            enabled ? 'translate-x-6' : 'translate-x-1'
          }`}
        />
      </button>
    </div>
  );

  const renderGeneralSettings = () => (
    <div className="space-y-6">
      <SettingCard title="System Configuration" description="Basic system settings and preferences">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">System Name</label>
            <input
              type="text"
              value={settings.general.systemName}
              onChange={(e) => updateSetting('general', 'systemName', e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Timezone</label>
              <select
                value={settings.general.timezone}
                onChange={(e) => updateSetting('general', 'timezone', e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="UTC-5">UTC-5 (Eastern)</option>
                <option value="UTC-6">UTC-6 (Central)</option>
                <option value="UTC-7">UTC-7 (Mountain)</option>
                <option value="UTC-8">UTC-8 (Pacific)</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Language</label>
              <select
                value={settings.general.language}
                onChange={(e) => updateSetting('general', 'language', e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="English">English</option>
                <option value="Spanish">Spanish</option>
                <option value="French">French</option>
                <option value="German">German</option>
              </select>
            </div>
          </div>
        </div>
      </SettingCard>

      <SettingCard title="Display Preferences" description="Customize how information is displayed">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Date Format</label>
            <select
              value={settings.general.dateFormat}
              onChange={(e) => updateSetting('general', 'dateFormat', e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="MM/DD/YYYY">MM/DD/YYYY</option>
              <option value="DD/MM/YYYY">DD/MM/YYYY</option>
              <option value="YYYY-MM-DD">YYYY-MM-DD</option>
            </select>
          </div>
        </div>
      </SettingCard>
    </div>
  );

  const renderNotificationSettings = () => (
    <div className="space-y-6">
      <SettingCard title="Notification Preferences" description="Configure how and when you receive notifications">
        <div className="space-y-2">
          <ToggleSwitch
            enabled={settings.notifications.emailNotifications}
            onChange={(value) => updateSetting('notifications', 'emailNotifications', value)}
            label="Email Notifications"
            description="Receive notifications via email"
          />
          <ToggleSwitch
            enabled={settings.notifications.smsNotifications}
            onChange={(value) => updateSetting('notifications', 'smsNotifications', value)}
            label="SMS Notifications"
            description="Receive notifications via text message"
          />
          <ToggleSwitch
            enabled={settings.notifications.pushNotifications}
            onChange={(value) => updateSetting('notifications', 'pushNotifications', value)}
            label="Push Notifications"
            description="Receive browser push notifications"
          />
        </div>
      </SettingCard>

      <SettingCard title="Alert Types" description="Choose which types of alerts you want to receive">
        <div className="space-y-2">
          <ToggleSwitch
            enabled={settings.notifications.criticalAlerts}
            onChange={(value) => updateSetting('notifications', 'criticalAlerts', value)}
            label="Critical System Alerts"
            description="Important system issues and emergencies"
          />
          <ToggleSwitch
            enabled={settings.notifications.donationReminders}
            onChange={(value) => updateSetting('notifications', 'donationReminders', value)}
            label="Donation Reminders"
            description="Reminders for upcoming donations"
          />
          <ToggleSwitch
            enabled={settings.notifications.matchingAlerts}
            onChange={(value) => updateSetting('notifications', 'matchingAlerts', value)}
            label="Matching Alerts"
            description="Notifications when matches are found"
          />
        </div>
      </SettingCard>
    </div>
  );

  const renderSecuritySettings = () => (
    <div className="space-y-6">
      <SettingCard title="Authentication" description="Manage login and authentication settings">
        <div className="space-y-4">
          <ToggleSwitch
            enabled={settings.security.twoFactorAuth}
            onChange={(value) => updateSetting('security', 'twoFactorAuth', value)}
            label="Two-Factor Authentication"
            description="Add an extra layer of security to your account"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Session Timeout (minutes)</label>
              <input
                type="number"
                value={settings.security.sessionTimeout}
                onChange={(e) => updateSetting('security', 'sessionTimeout', parseInt(e.target.value))}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Max Login Attempts</label>
              <input
                type="number"
                value={settings.security.loginAttempts}
                onChange={(e) => updateSetting('security', 'loginAttempts', parseInt(e.target.value))}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
        </div>
      </SettingCard>

      <SettingCard title="Password Policy" description="Configure password requirements">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Password Expiry (days)</label>
            <input
              type="number"
              value={settings.security.passwordExpiry}
              onChange={(e) => updateSetting('security', 'passwordExpiry', parseInt(e.target.value))}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <div className="bg-gray-50 rounded-lg p-4">
            <h4 className="text-sm font-medium text-gray-900 mb-2">Password Requirements</h4>
            <ul className="text-sm text-gray-600 space-y-1">
              <li className="flex items-center"><CheckIcon className="h-4 w-4 text-green-500 mr-2" />Minimum 8 characters</li>
              <li className="flex items-center"><CheckIcon className="h-4 w-4 text-green-500 mr-2" />At least one uppercase letter</li>
              <li className="flex items-center"><CheckIcon className="h-4 w-4 text-green-500 mr-2" />At least one number</li>
              <li className="flex items-center"><CheckIcon className="h-4 w-4 text-green-500 mr-2" />At least one special character</li>
            </ul>
          </div>
        </div>
      </SettingCard>
    </div>
  );

  const renderUserManagement = () => (
    <div className="space-y-6">
      <SettingCard title="User Roles & Permissions" description="Manage user access and permissions">
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-blue-50 rounded-lg p-4">
              <h4 className="font-medium text-blue-900">Administrator</h4>
              <p className="text-sm text-blue-700 mt-1">Full system access</p>
              <div className="text-2xl font-bold text-blue-600 mt-2">3</div>
            </div>
            <div className="bg-green-50 rounded-lg p-4">
              <h4 className="font-medium text-green-900">Medical Staff</h4>
              <p className="text-sm text-green-700 mt-1">Patient & donor management</p>
              <div className="text-2xl font-bold text-green-600 mt-2">12</div>
            </div>
            <div className="bg-yellow-50 rounded-lg p-4">
              <h4 className="font-medium text-yellow-900">Coordinator</h4>
              <p className="text-sm text-yellow-700 mt-1">Donation coordination</p>
              <div className="text-2xl font-bold text-yellow-600 mt-2">8</div>
            </div>
          </div>
        </div>
      </SettingCard>

      <SettingCard title="Active Sessions" description="Monitor and manage active user sessions">
        <div className="space-y-3">
          {[
            { user: 'Dr. Sarah Johnson', role: 'Administrator', location: 'New York, NY', lastActive: '2 minutes ago' },
            { user: 'Mike Chen', role: 'Medical Staff', location: 'Los Angeles, CA', lastActive: '15 minutes ago' },
            { user: 'Emily Davis', role: 'Coordinator', location: 'Chicago, IL', lastActive: '1 hour ago' }
          ].map((session, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <UserIcon className="h-4 w-4 text-blue-600" />
                </div>
                <div>
                  <div className="text-sm font-medium text-gray-900">{session.user}</div>
                  <div className="text-xs text-gray-500">{session.role} • {session.location}</div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-xs text-gray-500">{session.lastActive}</div>
                <button className="text-xs text-red-600 hover:text-red-800">Terminate</button>
              </div>
            </div>
          ))}
        </div>
      </SettingCard>
    </div>
  );

  const renderSystemSettings = () => (
    <div className="space-y-6">
      <SettingCard title="Backup & Recovery" description="Configure system backup and recovery options">
        <div className="space-y-4">
          <ToggleSwitch
            enabled={settings.system.autoBackup}
            onChange={(value) => updateSetting('system', 'autoBackup', value)}
            label="Automatic Backups"
            description="Enable automatic system backups"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Backup Frequency</label>
              <select
                value={settings.system.backupFrequency}
                onChange={(e) => updateSetting('system', 'backupFrequency', e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="hourly">Hourly</option>
                <option value="daily">Daily</option>
                <option value="weekly">Weekly</option>
                <option value="monthly">Monthly</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Data Retention (days)</label>
              <input
                type="number"
                value={settings.system.dataRetention}
                onChange={(e) => updateSetting('system', 'dataRetention', parseInt(e.target.value))}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
        </div>
      </SettingCard>

      <SettingCard title="System Maintenance" description="System maintenance and performance settings">
        <div className="space-y-4">
          <ToggleSwitch
            enabled={settings.system.maintenanceMode}
            onChange={(value) => updateSetting('system', 'maintenanceMode', value)}
            label="Maintenance Mode"
            description="Enable maintenance mode to restrict system access"
          />
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <div className="flex items-center">
              <ClockIcon className="h-5 w-5 text-yellow-600 mr-2" />
              <span className="text-sm font-medium text-yellow-800">Scheduled Maintenance</span>
            </div>
            <p className="text-sm text-yellow-700 mt-1">Next maintenance window: Sunday, 2:00 AM - 4:00 AM</p>
          </div>
        </div>
      </SettingCard>
    </div>
  );

  const renderContent = () => {
    switch (activeSection) {
      case 'general': return renderGeneralSettings();
      case 'notifications': return renderNotificationSettings();
      case 'security': return renderSecuritySettings();
      case 'users': return renderUserManagement();
      case 'system': return renderSystemSettings();
      default: return renderGeneralSettings();
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-gray-600 to-gray-800 rounded-xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">System Settings</h1>
            <p className="text-gray-200 mt-2">Configure and manage system preferences</p>
            <div className="flex items-center mt-4 space-x-6">
              <div className="flex items-center">
                <CogIcon className="h-5 w-5 mr-2" />
                <span className="text-sm">5 Categories</span>
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-green-400 rounded-full mr-2"></div>
                <span className="text-sm">All Systems Operational</span>
              </div>
            </div>
          </div>
          <CogIcon className="h-12 w-12 text-gray-300" />
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Sidebar */}
        <div className="lg:w-64">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
            <nav className="space-y-2">
              {sections.map((section) => {
                const Icon = section.icon;
                return (
                  <button
                    key={section.id}
                    onClick={() => setActiveSection(section.id)}
                    className={`w-full flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                      activeSection === section.id
                        ? 'bg-blue-100 text-blue-700'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    <Icon className="h-5 w-5 mr-3" />
                    {section.name}
                  </button>
                );
              })}
            </nav>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1">
          {renderContent()}
          
          {/* Save Button */}
          <div className="mt-6 flex justify-end">
            <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              Save Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;