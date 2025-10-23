import React, { useState, useEffect } from 'react';
import {
    BellIcon,
    ExclamationTriangleIcon,
    CheckCircleIcon,
    InformationCircleIcon,
    ClockIcon,
    EyeIcon,
    TrashIcon,
    FunnelIcon,
    MagnifyingGlassIcon
} from '@heroicons/react/24/outline';

const Notifications = () => {
    const [notifications, setNotifications] = useState([
        {
            id: 1,
            type: 'success',
            title: 'Successful Blood Donation',
            message: 'John Doe has successfully completed blood donation. Type: O+, Volume: 450ml',
            timestamp: '2 minutes ago',
            read: false,
            category: 'donation'
        },
        {
            id: 2,
            type: 'warning',
            title: 'Low Blood Inventory Alert',
            message: 'O- blood type inventory is running low. Current stock: 12 units. Recommended action: Schedule donation drives.',
            timestamp: '15 minutes ago',
            read: false,
            category: 'inventory'
        },
        {
            id: 3,
            type: 'info',
            title: 'Organ Match Found',
            message: 'Potential kidney match found for Patient #1234. Compatibility score: 95%. Contact medical team for evaluation.',
            timestamp: '1 hour ago',
            read: true,
            category: 'matching'
        },
        {
            id: 4,
            type: 'success',
            title: 'New Donor Registration',
            message: 'Sarah Johnson has registered as a new donor. Blood type: A+, Organ donor: Yes',
            timestamp: '2 hours ago',
            read: true,
            category: 'registration'
        },
        {
            id: 5,
            type: 'error',
            title: 'System Maintenance Required',
            message: 'Database backup failed. Manual intervention required. Contact system administrator immediately.',
            timestamp: '3 hours ago',
            read: false,
            category: 'system'
        },
        {
            id: 6,
            type: 'info',
            title: 'Donation Appointment Reminder',
            message: 'Mike Chen has a scheduled platelet donation appointment tomorrow at 10:00 AM.',
            timestamp: '4 hours ago',
            read: true,
            category: 'appointment'
        },
        {
            id: 7,
            type: 'warning',
            title: 'Expiring Blood Products',
            message: '8 units of AB+ blood will expire in 2 days. Consider redistribution or usage prioritization.',
            timestamp: '6 hours ago',
            read: false,
            category: 'inventory'
        },
        {
            id: 8,
            type: 'success',
            title: 'Successful Organ Transplant',
            message: 'Liver transplant completed successfully for Patient #5678. All vitals stable.',
            timestamp: '8 hours ago',
            read: true,
            category: 'transplant'
        }
    ]);

    const [filter, setFilter] = useState('all');
    const [searchTerm, setSearchTerm] = useState('');

    const notificationTypes = {
        success: { icon: CheckCircleIcon, color: 'green', bgColor: 'bg-green-50', textColor: 'text-green-800', iconColor: 'text-green-600' },
        warning: { icon: ExclamationTriangleIcon, color: 'yellow', bgColor: 'bg-yellow-50', textColor: 'text-yellow-800', iconColor: 'text-yellow-600' },
        error: { icon: ExclamationTriangleIcon, color: 'red', bgColor: 'bg-red-50', textColor: 'text-red-800', iconColor: 'text-red-600' },
        info: { icon: InformationCircleIcon, color: 'blue', bgColor: 'bg-blue-50', textColor: 'text-blue-800', iconColor: 'text-blue-600' }
    };

    const categories = [
        { id: 'all', name: 'All Notifications', count: notifications.length },
        { id: 'donation', name: 'Donations', count: notifications.filter(n => n.category === 'donation').length },
        { id: 'matching', name: 'Matching', count: notifications.filter(n => n.category === 'matching').length },
        { id: 'inventory', name: 'Inventory', count: notifications.filter(n => n.category === 'inventory').length },
        { id: 'system', name: 'System', count: notifications.filter(n => n.category === 'system').length }
    ];

    const unreadCount = notifications.filter(n => !n.read).length;

    const filteredNotifications = notifications.filter(notification => {
        const matchesFilter = filter === 'all' || notification.category === filter;
        const matchesSearch = notification.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            notification.message.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesFilter && matchesSearch;
    });

    const markAsRead = (id) => {
        setNotifications(prev => prev.map(notification =>
            notification.id === id ? { ...notification, read: true } : notification
        ));
    };

    const markAllAsRead = () => {
        setNotifications(prev => prev.map(notification => ({ ...notification, read: true })));
    };

    const deleteNotification = (id) => {
        setNotifications(prev => prev.filter(notification => notification.id !== id));
    };

    const clearAll = () => {
        setNotifications([]);
    };

    const NotificationCard = ({ notification }) => {
        const typeConfig = notificationTypes[notification.type];
        const Icon = typeConfig.icon;

        return (
            <div className={`bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-all duration-200 ${!notification.read ? 'border-l-4 border-l-blue-500' : ''}`}>
                <div className="flex items-start space-x-4">
                    <div className={`p-2 rounded-full ${typeConfig.bgColor}`}>
                        <Icon className={`h-6 w-6 ${typeConfig.iconColor}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between">
                            <div className="flex-1">
                                <h3 className={`text-lg font-semibold ${!notification.read ? 'text-gray-900' : 'text-gray-700'}`}>
                                    {notification.title}
                                    {!notification.read && <span className="ml-2 w-2 h-2 bg-blue-500 rounded-full inline-block"></span>}
                                </h3>
                                <p className="text-gray-600 mt-1 text-sm leading-relaxed">{notification.message}</p>
                                <div className="flex items-center mt-3 space-x-4">
                                    <div className="flex items-center text-xs text-gray-500">
                                        <ClockIcon className="h-4 w-4 mr-1" />
                                        {notification.timestamp}
                                    </div>
                                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${typeConfig.bgColor} ${typeConfig.textColor}`}>
                                        {notification.category}
                                    </span>
                                </div>
                            </div>
                            <div className="flex items-center space-x-2 ml-4">
                                {!notification.read && (
                                    <button
                                        onClick={() => markAsRead(notification.id)}
                                        className="p-1 text-gray-400 hover:text-blue-600 transition-colors"
                                        title="Mark as read"
                                    >
                                        <EyeIcon className="h-4 w-4" />
                                    </button>
                                )}
                                <button
                                    onClick={() => deleteNotification(notification.id)}
                                    className="p-1 text-gray-400 hover:text-red-600 transition-colors"
                                    title="Delete notification"
                                >
                                    <TrashIcon className="h-4 w-4" />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        );
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl p-6 text-white">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold">Notifications</h1>
                        <p className="text-blue-100 mt-2">Stay updated with system alerts and activities</p>
                        <div className="flex items-center mt-4 space-x-6">
                            <div className="flex items-center">
                                <BellIcon className="h-5 w-5 mr-2" />
                                <span className="text-sm">Total: {notifications.length}</span>
                            </div>
                            <div className="flex items-center">
                                <div className="w-2 h-2 bg-yellow-400 rounded-full mr-2"></div>
                                <span className="text-sm">Unread: {unreadCount}</span>
                            </div>
                        </div>
                    </div>
                    <BellIcon className="h-12 w-12 text-blue-200" />
                </div>
            </div>

            {/* Controls */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
                    <div className="flex flex-col sm:flex-row sm:items-center space-y-4 sm:space-y-0 sm:space-x-4">
                        {/* Search */}
                        <div className="relative">
                            <MagnifyingGlassIcon className="h-5 w-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                            <input
                                type="text"
                                placeholder="Search notifications..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full sm:w-64"
                            />
                        </div>

                        {/* Filter */}
                        <div className="relative">
                            <FunnelIcon className="h-5 w-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                            <select
                                value={filter}
                                onChange={(e) => setFilter(e.target.value)}
                                className="pl-10 pr-8 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white"
                            >
                                {categories.map(category => (
                                    <option key={category.id} value={category.id}>
                                        {category.name} ({category.count})
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center space-x-3">
                        {unreadCount > 0 && (
                            <button
                                onClick={markAllAsRead}
                                className="px-4 py-2 text-blue-600 border border-blue-600 rounded-lg hover:bg-blue-50 transition-colors"
                            >
                                Mark All Read
                            </button>
                        )}
                        <button
                            onClick={clearAll}
                            className="px-4 py-2 text-red-600 border border-red-600 rounded-lg hover:bg-red-50 transition-colors"
                        >
                            Clear All
                        </button>
                    </div>
                </div>
            </div>

            {/* Statistics Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-gray-600">Total Notifications</p>
                            <p className="text-3xl font-bold text-gray-900 mt-2">{notifications.length}</p>
                        </div>
                        <div className="p-3 rounded-full bg-blue-100">
                            <BellIcon className="h-8 w-8 text-blue-600" />
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-gray-600">Unread</p>
                            <p className="text-3xl font-bold text-yellow-600 mt-2">{unreadCount}</p>
                        </div>
                        <div className="p-3 rounded-full bg-yellow-100">
                            <ExclamationTriangleIcon className="h-8 w-8 text-yellow-600" />
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-gray-600">Critical Alerts</p>
                            <p className="text-3xl font-bold text-red-600 mt-2">
                                {notifications.filter(n => n.type === 'error').length}
                            </p>
                        </div>
                        <div className="p-3 rounded-full bg-red-100">
                            <ExclamationTriangleIcon className="h-8 w-8 text-red-600" />
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-gray-600">Success Notifications</p>
                            <p className="text-3xl font-bold text-green-600 mt-2">
                                {notifications.filter(n => n.type === 'success').length}
                            </p>
                        </div>
                        <div className="p-3 rounded-full bg-green-100">
                            <CheckCircleIcon className="h-8 w-8 text-green-600" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Notifications List */}
            <div className="space-y-4">
                {filteredNotifications.length > 0 ? (
                    filteredNotifications.map(notification => (
                        <NotificationCard key={notification.id} notification={notification} />
                    ))
                ) : (
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
                        <BellIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                        <h3 className="text-lg font-medium text-gray-900 mb-2">No notifications found</h3>
                        <p className="text-gray-500">
                            {searchTerm ? 'Try adjusting your search terms' : 'All caught up! No new notifications.'}
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Notifications;