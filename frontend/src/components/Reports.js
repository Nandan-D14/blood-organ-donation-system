import React, { useState } from 'react';
import { 
  ChartBarIcon, 
  DocumentChartBarIcon, 
  TrendingUpIcon,
  UsersIcon,
  HeartIcon,
  ClockIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon,
  ArrowDownTrayIcon,
  FunnelIcon
} from '@heroicons/react/24/outline';

const Reports = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('month');
  const [selectedReport, setSelectedReport] = useState('overview');

  // Mock data for reports
  const reportData = {
    overview: {
      totalDonations: 1247,
      successfulMatches: 892,
      activeDonors: 3456,
      waitingPatients: 234,
      monthlyGrowth: 12.5,
      successRate: 71.5
    },
    donations: {
      bloodDonations: 856,
      organDonations: 391,
      plateletDonations: 123,
      plasmaDonations: 89
    },
    bloodTypes: {
      'O+': 28.5,
      'A+': 22.3,
      'B+': 18.7,
      'AB+': 12.1,
      'O-': 8.9,
      'A-': 5.2,
      'B-': 3.1,
      'AB-': 1.2
    }
  };

  const reportTypes = [
    { id: 'overview', name: 'System Overview', icon: ChartBarIcon },
    { id: 'donations', name: 'Donation Analytics', icon: HeartIcon },
    { id: 'matching', name: 'Matching Reports', icon: UsersIcon },
    { id: 'trends', name: 'Trend Analysis', icon: TrendingUpIcon },
    { id: 'performance', name: 'Performance Metrics', icon: DocumentChartBarIcon }
  ];

  const periods = [
    { id: 'week', name: 'Last Week' },
    { id: 'month', name: 'Last Month' },
    { id: 'quarter', name: 'Last Quarter' },
    { id: 'year', name: 'Last Year' }
  ];

  const StatCard = ({ title, value, change, icon: Icon, color = 'blue' }) => (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-3xl font-bold text-gray-900 mt-2">{value}</p>
          {change && (
            <div className="flex items-center mt-2">
              <TrendingUpIcon className="h-4 w-4 text-green-500 mr-1" />
              <span className="text-sm text-green-600 font-medium">+{change}%</span>
              <span className="text-sm text-gray-500 ml-1">vs last period</span>
            </div>
          )}
        </div>
        <div className={`p-3 rounded-full bg-${color}-100`}>
          <Icon className={`h-8 w-8 text-${color}-600`} />
        </div>
      </div>
    </div>
  );

  const ChartCard = ({ title, children }) => (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">{title}</h3>
      {children}
    </div>
  );

  const BloodTypeChart = () => (
    <div className="space-y-3">
      {Object.entries(reportData.bloodTypes).map(([type, percentage]) => (
        <div key={type} className="flex items-center justify-between">
          <div className="flex items-center">
            <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center mr-3">
              <span className="text-sm font-bold text-red-600">{type}</span>
            </div>
            <span className="text-sm font-medium text-gray-700">{type}</span>
          </div>
          <div className="flex items-center space-x-3">
            <div className="w-24 bg-gray-200 rounded-full h-2">
              <div 
                className="bg-red-500 h-2 rounded-full transition-all duration-500"
                style={{ width: `${percentage * 3}%` }}
              ></div>
            </div>
            <span className="text-sm font-semibold text-gray-900 w-12">{percentage}%</span>
          </div>
        </div>
      ))}
    </div>
  );

  const DonationTypeChart = () => (
    <div className="grid grid-cols-2 gap-4">
      {Object.entries(reportData.donations).map(([type, count]) => (
        <div key={type} className="text-center p-4 bg-gray-50 rounded-lg">
          <div className="text-2xl font-bold text-gray-900">{count}</div>
          <div className="text-sm text-gray-600 capitalize">{type.replace(/([A-Z])/g, ' $1').trim()}</div>
        </div>
      ))}
    </div>
  );

  const RecentActivity = () => {
    const activities = [
      { id: 1, type: 'donation', message: 'Blood donation completed by John Doe', time: '2 hours ago', status: 'success' },
      { id: 2, type: 'match', message: 'Successful organ match found for Patient #1234', time: '4 hours ago', status: 'success' },
      { id: 3, type: 'alert', message: 'Low inventory alert for O- blood type', time: '6 hours ago', status: 'warning' },
      { id: 4, type: 'donation', message: 'Platelet donation scheduled for tomorrow', time: '8 hours ago', status: 'info' },
      { id: 5, type: 'match', message: 'Kidney match found for Patient #5678', time: '12 hours ago', status: 'success' }
    ];

    const getStatusIcon = (status) => {
      switch (status) {
        case 'success': return <CheckCircleIcon className="h-5 w-5 text-green-500" />;
        case 'warning': return <ExclamationTriangleIcon className="h-5 w-5 text-yellow-500" />;
        default: return <ClockIcon className="h-5 w-5 text-blue-500" />;
      }
    };

    return (
      <div className="space-y-4">
        {activities.map((activity) => (
          <div key={activity.id} className="flex items-start space-x-3 p-3 hover:bg-gray-50 rounded-lg transition-colors">
            {getStatusIcon(activity.status)}
            <div className="flex-1 min-w-0">
              <p className="text-sm text-gray-900">{activity.message}</p>
              <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
            </div>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-indigo-600 rounded-xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Reports & Analytics</h1>
            <p className="text-purple-100 mt-2">Comprehensive insights and data analysis</p>
          </div>
          <DocumentChartBarIcon className="h-12 w-12 text-purple-200" />
        </div>
      </div>

      {/* Controls */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
          <div className="flex items-center space-x-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Report Type</label>
              <select 
                value={selectedReport}
                onChange={(e) => setSelectedReport(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                {reportTypes.map((type) => (
                  <option key={type.id} value={type.id}>{type.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Time Period</label>
              <select 
                value={selectedPeriod}
                onChange={(e) => setSelectedPeriod(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                {periods.map((period) => (
                  <option key={period.id} value={period.id}>{period.name}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <button className="flex items-center px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors">
              <ArrowDownTrayIcon className="h-4 w-4 mr-2" />
              Export Report
            </button>
            <button className="flex items-center px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
              <FunnelIcon className="h-4 w-4 mr-2" />
              Filter
            </button>
          </div>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total Donations" 
          value={reportData.overview.totalDonations.toLocaleString()} 
          change={reportData.overview.monthlyGrowth}
          icon={HeartIcon}
          color="red"
        />
        <StatCard 
          title="Successful Matches" 
          value={reportData.overview.successfulMatches.toLocaleString()} 
          change={8.3}
          icon={CheckCircleIcon}
          color="green"
        />
        <StatCard 
          title="Active Donors" 
          value={reportData.overview.activeDonors.toLocaleString()} 
          change={15.7}
          icon={UsersIcon}
          color="blue"
        />
        <StatCard 
          title="Success Rate" 
          value={`${reportData.overview.successRate}%`} 
          change={2.1}
          icon={TrendingUpIcon}
          color="purple"
        />
      </div>

      {/* Charts and Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard title="Blood Type Distribution">
          <BloodTypeChart />
        </ChartCard>
        
        <ChartCard title="Donation Types">
          <DonationTypeChart />
        </ChartCard>
      </div>

      {/* Recent Activity */}
      <ChartCard title="Recent System Activity">
        <RecentActivity />
      </ChartCard>

      {/* Performance Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Peak Hours</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">9:00 AM - 11:00 AM</span>
              <span className="text-sm font-semibold text-green-600">High Activity</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">2:00 PM - 4:00 PM</span>
              <span className="text-sm font-semibold text-yellow-600">Medium Activity</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">6:00 PM - 8:00 PM</span>
              <span className="text-sm font-semibold text-red-600">Low Activity</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Critical Alerts</h3>
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <ExclamationTriangleIcon className="h-5 w-5 text-red-500" />
              <span className="text-sm text-gray-700">O- Blood Low Stock</span>
            </div>
            <div className="flex items-center space-x-2">
              <ExclamationTriangleIcon className="h-5 w-5 text-yellow-500" />
              <span className="text-sm text-gray-700">Platelet Expiry Alert</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircleIcon className="h-5 w-5 text-green-500" />
              <span className="text-sm text-gray-700">All Systems Normal</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Stats</h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-sm text-gray-600">Avg. Response Time</span>
              <span className="text-sm font-semibold text-gray-900">2.3 hours</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-gray-600">Match Success Rate</span>
              <span className="text-sm font-semibold text-green-600">94.2%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-gray-600">System Uptime</span>
              <span className="text-sm font-semibold text-blue-600">99.9%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;