import React from 'react';

const navigation = [
  { name: 'Dashboard', id: 'dashboard', icon: '📊' },
  { name: 'Donors', id: 'donors', icon: '🩸' },
  { name: 'Patients', id: 'patients', icon: '🏥' },
  { name: 'Donations', id: 'donations', icon: '💝' },
  { name: 'Matching', id: 'matching', icon: '🔍' },
];

function Sidebar({ activeTab, setActiveTab, sidebarOpen, setSidebarOpen }) {
  return (
    <>
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="fixed inset-0 bg-gray-900/80" onClick={() => setSidebarOpen(false)} />
          <div className="fixed inset-y-0 left-0 z-50 w-64 bg-white px-6 pb-4">
            <SidebarContent activeTab={activeTab} setActiveTab={setActiveTab} setSidebarOpen={setSidebarOpen} />
          </div>
        </div>
      )}

      {/* Desktop sidebar */}
      <div className="hidden lg:fixed lg:inset-y-0 lg:z-50 lg:flex lg:w-64 lg:flex-col">
        <div className="flex grow flex-col gap-y-5 overflow-y-auto bg-white px-6 pb-4 shadow-xl">
          <SidebarContent activeTab={activeTab} setActiveTab={setActiveTab} />
        </div>
      </div>
    </>
  );
}

function SidebarContent({ activeTab, setActiveTab, setSidebarOpen }) {
  return (
    <>
      <div className="flex h-16 shrink-0 items-center">
        <div className="flex items-center">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-r from-red-500 to-pink-600">
            <span className="text-white font-bold text-lg">❤️</span>
          </div>
          <div className="ml-3">
            <h1 className="text-xl font-bold text-gray-900">LifeLink</h1>
            <p className="text-xs text-gray-500">Donation System</p>
          </div>
        </div>
      </div>
      
      <nav className="flex flex-1 flex-col">
        <ul role="list" className="flex flex-1 flex-col gap-y-7">
          <li>
            <ul role="list" className="-mx-2 space-y-1">
              {navigation.map((item) => (
                <li key={item.name}>
                  <button
                    onClick={() => {
                      setActiveTab(item.id);
                      setSidebarOpen && setSidebarOpen(false);
                    }}
                    className={`group flex w-full gap-x-3 rounded-md p-3 text-left text-sm font-semibold leading-6 transition-all duration-200 ${
                      activeTab === item.id
                        ? 'bg-gradient-to-r from-red-50 to-pink-50 text-red-600 shadow-sm border-l-4 border-red-500'
                        : 'text-gray-700 hover:text-red-600 hover:bg-gray-50'
                    }`}
                  >
                    <span className="text-lg">{item.icon}</span>
                    {item.name}
                  </button>
                </li>
              ))}
            </ul>
          </li>
          
          <li className="mt-auto">
            <div className="rounded-lg bg-gradient-to-r from-red-50 to-pink-50 p-4">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <div className="h-8 w-8 rounded-full bg-gradient-to-r from-red-500 to-pink-600 flex items-center justify-center">
                    <span className="text-white text-sm font-medium">A</span>
                  </div>
                </div>
                <div className="ml-3">
                  <p className="text-sm font-medium text-gray-900">Admin User</p>
                  <p className="text-xs text-gray-500">admin@lifelink.com</p>
                </div>
              </div>
            </div>
          </li>
        </ul>
      </nav>
    </>
  );
}

export default Sidebar;