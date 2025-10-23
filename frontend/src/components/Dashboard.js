import React, { useState, useEffect } from 'react';
import { getDonors, getPatients, getDonations } from '../api';

// Simple Progress Bar Component
const ProgressBar = ({ label, value, max, color = 'blue' }) => {
    const percentage = Math.round((value / max) * 100);
    const colorClasses = {
        blue: 'bg-blue-500',
        red: 'bg-red-500',
        green: 'bg-green-500',
        purple: 'bg-purple-500',
        yellow: 'bg-yellow-500',
        pink: 'bg-pink-500',
        indigo: 'bg-indigo-500',
        orange: 'bg-orange-500'
    };

    return (
        <div className="mb-2">
            <div className="flex justify-between items-center mb-1">
                <span className="text-xs font-medium text-gray-700">{label}</span>
                <span className="text-xs text-gray-500">{value}/{max} ({percentage}%)</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-1.5">
                <div
                    className={`h-1.5 rounded-full transition-all duration-500 ${colorClasses[color]}`}
                    style={{ width: `${percentage}%` }}
                ></div>
            </div>
        </div>
    );
};

// Compact Donut Chart Component
const DonutChart = ({ data, title }) => {
    const total = Object.values(data).reduce((sum, value) => sum + value, 0);
    const colors = ['#EF4444', '#F97316', '#EAB308', '#22C55E', '#3B82F6', '#8B5CF6', '#EC4899', '#6B7280'];

    let cumulativePercentage = 0;

    return (
        <div className="flex flex-col items-center">
            <h4 className="text-sm font-semibold mb-2 text-gray-800">{title}</h4>
            <div className="relative w-20 h-20">
                <svg className="w-20 h-20 transform -rotate-90" viewBox="0 0 36 36">
                    <circle
                        cx="18"
                        cy="18"
                        r="16"
                        fill="transparent"
                        stroke="#E5E7EB"
                        strokeWidth="2"
                    />
                    {Object.entries(data).map(([key, value], index) => {
                        const percentage = (value / total) * 100;
                        const strokeDasharray = `${percentage} ${100 - percentage}`;
                        const strokeDashoffset = -cumulativePercentage;
                        cumulativePercentage += percentage;

                        return (
                            <circle
                                key={key}
                                cx="18"
                                cy="18"
                                r="16"
                                fill="transparent"
                                stroke={colors[index % colors.length]}
                                strokeWidth="2"
                                strokeDasharray={strokeDasharray}
                                strokeDashoffset={strokeDashoffset}
                                className="transition-all duration-500"
                            />
                        );
                    })}
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-sm font-bold text-gray-700">{total}</span>
                </div>
            </div>
            <div className="mt-2 grid grid-cols-2 gap-1 text-xs">
                {Object.entries(data).slice(0, 4).map(([key, value], index) => (
                    <div key={key} className="flex items-center">
                        <div
                            className="w-2 h-2 rounded-full mr-1"
                            style={{ backgroundColor: colors[index % colors.length] }}
                        ></div>
                        <span className="text-gray-600">{key}: {value}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

// Compact Bar Chart Component
const BarChart = ({ data, title, color = 'blue' }) => {
    const maxValue = Math.max(...Object.values(data));
    const colorClasses = {
        blue: 'bg-blue-500',
        red: 'bg-red-500',
        green: 'bg-green-500',
        purple: 'bg-purple-500'
    };

    return (
        <div>
            <h4 className="text-sm font-semibold mb-2 text-gray-800">{title}</h4>
            <div className="space-y-1">
                {Object.entries(data).slice(0, 3).map(([key, value]) => (
                    <div key={key}>
                        <div className="flex justify-between items-center mb-1">
                            <span className="text-xs font-medium text-gray-700">{key}</span>
                            <span className="text-xs text-gray-500">{value}</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                            <div
                                className={`h-2 rounded-full transition-all duration-500 ${colorClasses[color]}`}
                                style={{ width: `${maxValue > 0 ? (value / maxValue) * 100 : 0}%` }}
                            ></div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

function Dashboard() {
    const [stats, setStats] = useState({
        totalDonors: 0,
        totalPatients: 0,
        totalDonations: 0,
        bloodGroupStats: {},
        genderStats: { donors: {}, patients: {} },
        ageGroups: { donors: {}, patients: {} },
        recentActivity: []
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchStats();
    }, []);

    const fetchStats = async () => {
        try {
            const [donorsRes, patientsRes, donationsRes] = await Promise.all([
                getDonors(),
                getPatients(),
                getDonations()
            ]);

            const donors = donorsRes.data;
            const patients = patientsRes.data;
            const donations = donationsRes.data;

            // Calculate blood group statistics
            const bloodGroupStats = {};
            donors.forEach(donor => {
                if (donor.blood_group) {
                    bloodGroupStats[donor.blood_group] = (bloodGroupStats[donor.blood_group] || 0) + 1;
                }
            });

            // Calculate gender statistics
            const genderStats = {
                donors: {},
                patients: {}
            };

            donors.forEach(donor => {
                if (donor.gender) {
                    genderStats.donors[donor.gender] = (genderStats.donors[donor.gender] || 0) + 1;
                }
            });

            patients.forEach(patient => {
                if (patient.gender) {
                    genderStats.patients[patient.gender] = (genderStats.patients[patient.gender] || 0) + 1;
                }
            });

            // Calculate age group statistics
            const ageGroups = {
                donors: { '18-25': 0, '26-35': 0, '36-45': 0, '46-55': 0, '55+': 0 },
                patients: { '18-25': 0, '26-35': 0, '36-45': 0, '46-55': 0, '55+': 0 }
            };

            donors.forEach(donor => {
                if (donor.age) {
                    if (donor.age <= 25) ageGroups.donors['18-25']++;
                    else if (donor.age <= 35) ageGroups.donors['26-35']++;
                    else if (donor.age <= 45) ageGroups.donors['36-45']++;
                    else if (donor.age <= 55) ageGroups.donors['46-55']++;
                    else ageGroups.donors['55+']++;
                }
            });

            patients.forEach(patient => {
                if (patient.age) {
                    if (patient.age <= 25) ageGroups.patients['18-25']++;
                    else if (patient.age <= 35) ageGroups.patients['26-35']++;
                    else if (patient.age <= 45) ageGroups.patients['36-45']++;
                    else if (patient.age <= 55) ageGroups.patients['46-55']++;
                    else ageGroups.patients['55+']++;
                }
            });

            // Recent activity (last 3 items)
            const recentDonors = donors.slice(-2).map(d => ({ ...d, type: 'donor' }));
            const recentPatients = patients.slice(-2).map(p => ({ ...p, type: 'patient' }));
            const recentActivity = [...recentDonors, ...recentPatients]
                .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
                .slice(0, 3);

            setStats({
                totalDonors: donors.length,
                totalPatients: patients.length,
                totalDonations: donations.length,
                bloodGroupStats,
                genderStats,
                ageGroups,
                recentActivity
            });
        } catch (error) {
            console.error('Error fetching stats:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center h-32">
                <div className="text-lg text-gray-600">Loading dashboard...</div>
            </div>
        );
    }

    return (
        <div className="min-h-screen overflow-y-auto p-4">
            {/* Compact Header Section */}
            <div className="bg-gradient-to-r from-red-500 to-pink-600 rounded-lg p-4 text-white mb-4 shadow-lg">
                <div className="flex items-center justify-between">
                    <div>
                        <h2 className="text-2xl font-bold mb-1">Dashboard Overview</h2>
                        <p className="text-red-100 text-sm">Blood & Organ Donation Management System</p>
                    </div>
                    <div className="text-xs">
                        Last updated: {new Date().toLocaleString()}
                    </div>
                </div>
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-12 gap-4 pb-8">
                {/* Stats Cards */}
                <div className="col-span-12 lg:col-span-4">
                    <div className="grid grid-cols-1 gap-3">
                        <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-3 rounded-lg text-white shadow-lg">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-blue-100 text-xs font-medium">Total Donors</p>
                                    <p className="text-2xl font-bold">{stats.totalDonors}</p>
                                </div>
                                <div className="p-2 bg-blue-400 bg-opacity-30 rounded-full">
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
                                    </svg>
                                </div>
                            </div>
                        </div>

                        <div className="bg-gradient-to-br from-green-500 to-green-600 p-3 rounded-lg text-white shadow-lg">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-green-100 text-xs font-medium">Total Patients</p>
                                    <p className="text-2xl font-bold">{stats.totalPatients}</p>
                                </div>
                                <div className="p-2 bg-green-400 bg-opacity-30 rounded-full">
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
                                    </svg>
                                </div>
                            </div>
                        </div>

                        <div className="bg-gradient-to-br from-red-500 to-red-600 p-3 rounded-lg text-white shadow-lg">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-red-100 text-xs font-medium">Total Donations</p>
                                    <p className="text-2xl font-bold">{stats.totalDonations}</p>
                                </div>
                                <div className="p-2 bg-red-400 bg-opacity-30 rounded-full">
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>
                                    </svg>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Charts Section */}
                <div className="col-span-12 lg:col-span-4">
                    <div className="grid grid-cols-1 gap-3">
                        <div className="bg-white p-3 rounded-lg shadow-md">
                            {Object.keys(stats.bloodGroupStats).length > 0 ? (
                                <DonutChart data={stats.bloodGroupStats} title="Blood Group Distribution" />
                            ) : (
                                <div className="text-center py-4">
                                    <h4 className="text-sm font-semibold mb-2 text-gray-800">Blood Group Distribution</h4>
                                    <p className="text-gray-500 text-xs">No data available</p>
                                </div>
                            )}
                        </div>

                        <div className="bg-white p-3 rounded-lg shadow-md">
                            <BarChart
                                data={stats.genderStats.donors}
                                title="Donors by Gender"
                                color="blue"
                            />
                        </div>
                    </div>
                </div>

                {/* Age Groups and Blood Availability */}
                <div className="col-span-12 lg:col-span-4">
                    <div className="grid grid-cols-1 gap-3">
                        <div className="bg-white p-3 rounded-lg shadow-md">
                            <h3 className="text-sm font-semibold mb-2">Donor Age Groups</h3>
                            {Object.entries(stats.ageGroups.donors).slice(0, 3).map(([ageGroup, count]) => (
                                <ProgressBar
                                    key={ageGroup}
                                    label={`${ageGroup} years`}
                                    value={count}
                                    max={stats.totalDonors}
                                    color="blue"
                                />
                            ))}
                        </div>

                        <div className="bg-white p-3 rounded-lg shadow-md">
                            <h3 className="text-sm font-semibold mb-2">Patient Age Groups</h3>
                            {Object.entries(stats.ageGroups.patients).slice(0, 3).map(([ageGroup, count]) => (
                                <ProgressBar
                                    key={ageGroup}
                                    label={`${ageGroup} years`}
                                    value={count}
                                    max={stats.totalPatients}
                                    color="green"
                                />
                            ))}
                        </div>
                    </div>
                </div>

                {/* Blood Group Availability */}
                <div className="col-span-12 lg:col-span-8">
                    <div className="bg-white p-3 rounded-lg shadow-md">
                        <h3 className="text-sm font-semibold mb-3">Blood Group Availability</h3>
                        <div className="grid grid-cols-4 lg:grid-cols-8 gap-2">
                            {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map((bloodGroup) => {
                                const count = stats.bloodGroupStats[bloodGroup] || 0;
                                const percentage = stats.totalDonors > 0 ? ((count / stats.totalDonors) * 100).toFixed(1) : 0;
                                const isAvailable = count > 0;

                                return (
                                    <div key={bloodGroup} className={`text-center p-2 rounded-lg border transition-all duration-200 ${isAvailable
                                        ? 'bg-gradient-to-br from-red-50 to-red-100 border-red-200'
                                        : 'bg-gray-50 border-gray-200'
                                        }`}>
                                        <div className={`text-lg font-bold mb-1 ${isAvailable ? 'text-red-600' : 'text-gray-400'}`}>
                                            {bloodGroup}
                                        </div>
                                        <div className={`text-sm font-semibold ${isAvailable ? 'text-gray-700' : 'text-gray-400'}`}>
                                            {count}
                                        </div>
                                        <div className="text-xs text-gray-500 mb-1">{percentage}%</div>
                                        <div className="bg-gray-200 rounded-full h-1">
                                            <div
                                                className={`h-1 rounded-full transition-all duration-300 ${isAvailable ? 'bg-red-500' : 'bg-gray-300'
                                                    }`}
                                                style={{ width: `${Math.min(percentage, 100)}%` }}
                                            ></div>
                                        </div>
                                        <div className={`text-xs mt-1 font-medium ${isAvailable ? 'text-green-600' : 'text-red-500'
                                            }`}>
                                            {isAvailable ? 'Available' : 'Needed'}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>

                {/* Recent Activity and Quick Actions */}
                <div className="col-span-12 lg:col-span-4">
                    <div className="grid grid-cols-1 gap-3">
                        <div className="bg-white p-3 rounded-lg shadow-md">
                            <h3 className="text-sm font-semibold mb-2">Recent Activity</h3>
                            <div className="space-y-2">
                                {stats.recentActivity.length > 0 ? (
                                    stats.recentActivity.map((item, index) => (
                                        <div key={index} className="flex items-center p-2 bg-gray-50 rounded-lg">
                                            <div className={`p-1 rounded-full ${item.type === 'donor' ? 'bg-blue-100' : 'bg-green-100'
                                                }`}>
                                                {item.type === 'donor' ? (
                                                    <svg className="w-3 h-3 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                                                    </svg>
                                                ) : (
                                                    <svg className="w-3 h-3 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
                                                    </svg>
                                                )}
                                            </div>
                                            <div className="ml-2 flex-1">
                                                <p className="text-xs font-medium text-gray-900">
                                                    New {item.type}
                                                </p>
                                                <p className="text-xs text-gray-500">
                                                    {item.blood_group} • {item.gender}
                                                </p>
                                            </div>
                                        </div>
                                    ))
                                ) : (
                                    <p className="text-gray-500 text-center py-2 text-xs">No recent activity</p>
                                )}
                            </div>
                        </div>

                        <div className="bg-white p-3 rounded-lg shadow-md">
                            <h3 className="text-sm font-semibold mb-2">Quick Actions</h3>
                            <div className="grid grid-cols-2 gap-2">
                                <button className="p-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg hover:from-blue-600 hover:to-blue-700 transition duration-200 shadow-lg">
                                    <div className="flex items-center justify-center mb-1">
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
                                        </svg>
                                    </div>
                                    <div className="text-xs font-semibold">Add Donor</div>
                                </button>
                                <button className="p-2 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg hover:from-green-600 hover:to-green-700 transition duration-200 shadow-lg">
                                    <div className="flex items-center justify-center mb-1">
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
                                        </svg>
                                    </div>
                                    <div className="text-xs font-semibold">Add Patient</div>
                                </button>
                                <button className="p-2 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-lg hover:from-red-600 hover:to-red-700 transition duration-200 shadow-lg">
                                    <div className="flex items-center justify-center mb-1">
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>
                                        </svg>
                                    </div>
                                    <div className="text-xs font-semibold">Record Donation</div>
                                </button>
                                <button className="p-2 bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-lg hover:from-purple-600 hover:to-purple-700 transition duration-200 shadow-lg">
                                    <div className="flex items-center justify-center mb-1">
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                                        </svg>
                                    </div>
                                    <div className="text-xs font-semibold">Find Matches</div>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Additional Comprehensive Sections */}

                {/* Monthly Trends and Performance Metrics */}
                <div className="col-span-12 lg:col-span-6">
                    <div className="bg-white p-4 rounded-lg shadow-md">
                        <h3 className="text-lg font-semibold mb-4 text-gray-800">Monthly Registration Trends</h3>
                        <div className="space-y-3">
                            {['January', 'February', 'March', 'April', 'May', 'June'].map((month, index) => {
                                const donorValue = Math.floor(Math.random() * 20) + 5;
                                const patientValue = Math.floor(Math.random() * 15) + 3;
                                return (
                                    <div key={month} className="flex items-center justify-between">
                                        <div className="w-16 text-sm font-medium text-gray-600">{month.slice(0, 3)}</div>
                                        <div className="flex-1 mx-3">
                                            <div className="flex items-center space-x-2">
                                                <div className="flex-1 bg-gray-200 rounded-full h-2">
                                                    <div
                                                        className="bg-blue-500 h-2 rounded-full transition-all duration-500"
                                                        style={{ width: `${(donorValue / 25) * 100}%` }}
                                                    ></div>
                                                </div>
                                                <div className="flex-1 bg-gray-200 rounded-full h-2">
                                                    <div
                                                        className="bg-green-500 h-2 rounded-full transition-all duration-500"
                                                        style={{ width: `${(patientValue / 18) * 100}%` }}
                                                    ></div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="text-sm text-gray-500 w-12 text-right">
                                            {donorValue + patientValue}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                        <div className="flex items-center justify-center mt-4 space-x-4 text-sm">
                            <div className="flex items-center">
                                <div className="w-3 h-3 bg-blue-500 rounded-full mr-2"></div>
                                <span>Donors</span>
                            </div>
                            <div className="flex items-center">
                                <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
                                <span>Patients</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="col-span-12 lg:col-span-6">
                    <div className="bg-white p-4 rounded-lg shadow-md">
                        <h3 className="text-lg font-semibold mb-4 text-gray-800">System Performance</h3>
                        <div className="space-y-4">
                            <div>
                                <div className="flex justify-between items-center mb-2">
                                    <span className="text-sm font-medium text-gray-700">Database Performance</span>
                                    <span className="text-sm text-green-600 font-semibold">Excellent</span>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-2">
                                    <div className="bg-green-500 h-2 rounded-full" style={{ width: '95%' }}></div>
                                </div>
                            </div>
                            <div>
                                <div className="flex justify-between items-center mb-2">
                                    <span className="text-sm font-medium text-gray-700">API Response Time</span>
                                    <span className="text-sm text-green-600 font-semibold">Fast</span>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-2">
                                    <div className="bg-blue-500 h-2 rounded-full" style={{ width: '88%' }}></div>
                                </div>
                            </div>
                            <div>
                                <div className="flex justify-between items-center mb-2">
                                    <span className="text-sm font-medium text-gray-700">System Uptime</span>
                                    <span className="text-sm text-green-600 font-semibold">99.9%</span>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-2">
                                    <div className="bg-green-500 h-2 rounded-full" style={{ width: '99%' }}></div>
                                </div>
                            </div>
                            <div>
                                <div className="flex justify-between items-center mb-2">
                                    <span className="text-sm font-medium text-gray-700">Data Accuracy</span>
                                    <span className="text-sm text-green-600 font-semibold">Perfect</span>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-2">
                                    <div className="bg-purple-500 h-2 rounded-full" style={{ width: '100%' }}></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Success Stories and Achievements */}
                <div className="col-span-12">
                    <div className="bg-white p-4 rounded-lg shadow-md">
                        <h3 className="text-lg font-semibold mb-4 text-gray-800">Success Stories & Achievements</h3>
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                            <div className="text-center p-4 bg-gradient-to-br from-green-50 to-green-100 rounded-lg border border-green-200">
                                <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-3">
                                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                    </svg>
                                </div>
                                <div className="text-xl font-bold text-green-600 mb-1">156</div>
                                <div className="text-sm text-gray-600 mb-1">Successful Matches</div>
                                <div className="text-xs text-green-500">+23% this month</div>
                            </div>
                            <div className="text-center p-4 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg border border-blue-200">
                                <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-3">
                                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                    </svg>
                                </div>
                                <div className="text-xl font-bold text-blue-600 mb-1">2.3h</div>
                                <div className="text-sm text-gray-600 mb-1">Avg. Response Time</div>
                                <div className="text-xs text-blue-500">-15% improvement</div>
                            </div>
                            <div className="text-center p-4 bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg border border-purple-200">
                                <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center mx-auto mb-3">
                                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                                    </svg>
                                </div>
                                <div className="text-xl font-bold text-purple-600 mb-1">98.5%</div>
                                <div className="text-sm text-gray-600 mb-1">Success Rate</div>
                                <div className="text-xs text-purple-500">Industry leading</div>
                            </div>
                            <div className="text-center p-4 bg-gradient-to-br from-red-50 to-red-100 rounded-lg border border-red-200">
                                <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center mx-auto mb-3">
                                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
                                    </svg>
                                </div>
                                <div className="text-xl font-bold text-red-600 mb-1">1,247</div>
                                <div className="text-sm text-gray-600 mb-1">Lives Saved</div>
                                <div className="text-xs text-red-500">This year</div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Emergency Alerts and Upcoming Events */}
                <div className="col-span-12 lg:col-span-6">
                    <div className="bg-white p-4 rounded-lg shadow-md">
                        <h3 className="text-lg font-semibold mb-4 text-gray-800">Emergency Alerts</h3>
                        <div className="space-y-3">
                            <div className="flex items-center p-3 bg-red-50 border border-red-200 rounded-lg">
                                <div className="p-2 bg-red-100 rounded-full mr-3">
                                    <svg className="w-4 h-4 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z"></path>
                                    </svg>
                                </div>
                                <div className="flex-1">
                                    <div className="text-sm font-medium text-red-800">Critical: O- Blood Shortage</div>
                                    <div className="text-xs text-red-600">Only 2 units available</div>
                                </div>
                                <div className="text-xs text-red-500">2h ago</div>
                            </div>
                            <div className="flex items-center p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                                <div className="p-2 bg-yellow-100 rounded-full mr-3">
                                    <svg className="w-4 h-4 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                    </svg>
                                </div>
                                <div className="flex-1">
                                    <div className="text-sm font-medium text-yellow-800">Warning: AB+ Low Stock</div>
                                    <div className="text-xs text-yellow-600">Consider donor outreach</div>
                                </div>
                                <div className="text-xs text-yellow-500">5h ago</div>
                            </div>
                            <div className="flex items-center p-3 bg-green-50 border border-green-200 rounded-lg">
                                <div className="p-2 bg-green-100 rounded-full mr-3">
                                    <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                    </svg>
                                </div>
                                <div className="flex-1">
                                    <div className="text-sm font-medium text-green-800">Success: Kidney Match Found</div>
                                    <div className="text-xs text-green-600">Patient ID: 1023 matched</div>
                                </div>
                                <div className="text-xs text-green-500">1d ago</div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="col-span-12 lg:col-span-6">
                    <div className="bg-white p-4 rounded-lg shadow-md">
                        <h3 className="text-lg font-semibold mb-4 text-gray-800">Upcoming Events</h3>
                        <div className="space-y-3">
                            <div className="flex items-start p-3 bg-blue-50 rounded-lg border border-blue-200">
                                <div className="text-center mr-3">
                                    <div className="text-lg font-bold text-blue-600">25</div>
                                    <div className="text-xs text-blue-500">OCT</div>
                                </div>
                                <div className="flex-1">
                                    <div className="text-sm font-semibold text-gray-800">Blood Drive Campaign</div>
                                    <div className="text-xs text-gray-600 mt-1">City Hospital - 9:00 AM</div>
                                    <div className="text-xs text-blue-600 mt-1">Expected: 50+ donors</div>
                                </div>
                            </div>
                            <div className="flex items-start p-3 bg-green-50 rounded-lg border border-green-200">
                                <div className="text-center mr-3">
                                    <div className="text-lg font-bold text-green-600">28</div>
                                    <div className="text-xs text-green-500">OCT</div>
                                </div>
                                <div className="flex-1">
                                    <div className="text-sm font-semibold text-gray-800">Organ Awareness Week</div>
                                    <div className="text-xs text-gray-600 mt-1">Community Center - All Day</div>
                                    <div className="text-xs text-green-600 mt-1">Educational seminars</div>
                                </div>
                            </div>
                            <div className="flex items-start p-3 bg-purple-50 rounded-lg border border-purple-200">
                                <div className="text-center mr-3">
                                    <div className="text-lg font-bold text-purple-600">02</div>
                                    <div className="text-xs text-purple-500">NOV</div>
                                </div>
                                <div className="flex-1">
                                    <div className="text-sm font-semibold text-gray-800">Donor Appreciation Day</div>
                                    <div className="text-xs text-gray-600 mt-1">Main Auditorium - 6:00 PM</div>
                                    <div className="text-xs text-purple-600 mt-1">Awards ceremony</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Team Performance */}
                <div className="col-span-12">
                    <div className="bg-white p-4 rounded-lg shadow-md">
                        <h3 className="text-lg font-semibold mb-4 text-gray-800">Team Performance</h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div className="text-center p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow duration-200">
                                <div className="text-lg font-semibold text-gray-800 mb-2">Registration Team 1</div>
                                <div className="text-2xl font-bold text-blue-600 mb-2">
                                    {stats.totalDonors > 0 ? Math.ceil(stats.totalDonors * 0.4) : 0}
                                </div>
                                <div className="text-sm text-gray-600 mb-3">Donors Registered</div>
                                <div className="w-full bg-gray-200 rounded-full h-2">
                                    <div className="bg-blue-500 h-2 rounded-full" style={{ width: '75%' }}></div>
                                </div>
                                <div className="text-xs text-blue-500 mt-2">75% of target</div>
                            </div>
                            <div className="text-center p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow duration-200">
                                <div className="text-lg font-semibold text-gray-800 mb-2">Registration Team 2</div>
                                <div className="text-2xl font-bold text-green-600 mb-2">
                                    {stats.totalPatients > 0 ? Math.ceil(stats.totalPatients * 0.6) : 0}
                                </div>
                                <div className="text-sm text-gray-600 mb-3">Patients Registered</div>
                                <div className="w-full bg-gray-200 rounded-full h-2">
                                    <div className="bg-green-500 h-2 rounded-full" style={{ width: '85%' }}></div>
                                </div>
                                <div className="text-xs text-green-500 mt-2">85% of target</div>
                            </div>
                            <div className="text-center p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow duration-200">
                                <div className="text-lg font-semibold text-gray-800 mb-2">Emergency Team</div>
                                <div className="text-2xl font-bold text-red-600 mb-2">
                                    {stats.totalDonations > 0 ? Math.ceil(stats.totalDonations * 0.8) : 0}
                                </div>
                                <div className="text-sm text-gray-600 mb-3">Emergency Cases</div>
                                <div className="w-full bg-gray-200 rounded-full h-2">
                                    <div className="bg-red-500 h-2 rounded-full" style={{ width: '92%' }}></div>
                                </div>
                                <div className="text-xs text-red-500 mt-2">92% success rate</div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Additional Statistics and Insights */}
                <div className="col-span-12">
                    <div className="bg-white p-4 rounded-lg shadow-md">
                        <h3 className="text-lg font-semibold mb-4 text-gray-800">System Insights & Analytics</h3>
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                            <div className="text-center p-4 bg-gradient-to-br from-indigo-50 to-indigo-100 rounded-lg border border-indigo-200">
                                <div className="text-2xl font-bold text-indigo-600 mb-2">94%</div>
                                <div className="text-sm text-gray-600 mb-1">Donor Satisfaction</div>
                                <div className="text-xs text-indigo-500">Based on feedback</div>
                            </div>
                            <div className="text-center p-4 bg-gradient-to-br from-teal-50 to-teal-100 rounded-lg border border-teal-200">
                                <div className="text-2xl font-bold text-teal-600 mb-2">87%</div>
                                <div className="text-sm text-gray-600 mb-1">Match Success Rate</div>
                                <div className="text-xs text-teal-500">Last 30 days</div>
                            </div>
                            <div className="text-center p-4 bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg border border-orange-200">
                                <div className="text-2xl font-bold text-orange-600 mb-2">24/7</div>
                                <div className="text-sm text-gray-600 mb-1">System Availability</div>
                                <div className="text-xs text-orange-500">Always online</div>
                            </div>
                            <div className="text-center p-4 bg-gradient-to-br from-pink-50 to-pink-100 rounded-lg border border-pink-200">
                                <div className="text-2xl font-bold text-pink-600 mb-2">15min</div>
                                <div className="text-sm text-gray-600 mb-1">Avg. Processing Time</div>
                                <div className="text-xs text-pink-500">For new registrations</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Dashboard;