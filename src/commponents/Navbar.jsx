import React, { useState } from 'react';
import { Home, Settings, Layers, Menu, User, LogOut } from 'lucide-react';

const Navbar = () => {
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const toggleDropdown = (menu) => {
    setActiveDropdown(activeDropdown === menu ? null : menu);
  };

  const navigationItems = [
      { icon: Home, hasDropdown: true, items: ['Navigator', 'Fee Categories', 'Bulk Fee Revision', 'Bulk Fee Concession', 'Fee Structure', 'Fee Concession', 'Regular Fee', 'Fee Collection', 'Custom Fee', 'Bank Reconciliation', 'Final settlements', 'Banks API Logs', 'Reports'] },
    { icon: Settings, hasDropdown: true, items: ['Navigator', 'Fee Categories', 'Bulk Fee Revision', 'Bulk Fee Concession', 'Fee Structure', 'Fee Concession', 'Regular Fee', 'Fee Collection', 'Custom Fee', 'Bank Reconciliation', 'Final settlements', 'Banks API Logs', 'Reports'] },
    { icon: Layers, hasDropdown: true, items: ['Navigator', 'Fee Categories', 'Bulk Fee Revision', 'Bulk Fee Concession', 'Fee Structure', 'Fee Concession', 'Regular Fee', 'Fee Collection', 'Custom Fee', 'Bank Reconciliation', 'Final settlements', 'Banks API Logs', 'Reports'] },
    { name: 'Students', hasDropdown: true, items: ['Navigator', 'Inquiry Statuses', 'Inquiries', 'Registrations', 'Students', 'Attendence', 'Leaves', 'Transfer Reasons', 'Transfers', 'Withdrawal Reasons', 'Withdrawals', 'Rejions', 'Graduates', 'Promotions', 'SMS Templates', 'SMS', 'HomeWork', 'Notices', 'App Notifications', 'Statistics', 'Profile Revisions', 'Students Lists', 'Reports', ''] },
    { name: 'Billing', hasDropdown: true, items: ['Navigator', 'Fee Categories', 'Bulk Fee Revision', 'Bulk Fee Concession', 'Fee Structure', 'Fee Concession', 'Regular Fee', 'Fee Collection', 'Custom Fee', 'Bank Reconciliation', 'Final settlements', 'Banks API Logs', 'Reports'] },
    { name: 'Exams', hasDropdown: true, items: ['Subjects Assignment', 'Class Teachers', 'Grades', 'comments', 'Exams', 'Mraks', 'Reports Cards', 'Analysis'] },
    { name: 'Timetable', hasDropdown: true, items: ['Periods', 'Seasons', 'Timetables', 'Scheduler', 'Reports'] },
    { name: 'eCalendar', hasDropdown: true, items: ['Calendar', 'Categories', 'Events', 'Tasks', 'Photos', 'Videos'] },
    { name: 'HR', hasDropdown: true, items: ['Navigator', 'Employees', 'Dempartments', 'Groups', 'Designations', 'Attendance', 'Leave Types', 'Rosters', 'Leaves', 'Transfers Reasons', 'Transfers', 'Leaves Quota', 'Resignation Reasons', 'Promotions', 'Resignations', 'Rejions', 'Holidays', 'Asset Types', 'Assets', 'SMS Templates', 'SMS', 'Notices', 'Statistics', 'App Notifications', 'Employess Lists', 'Reports'] },
    { name: 'Payroll', hasDropdown: true, items: ['Social Security', 'EOBI', 'Provident Fund', 'Income Tax', 'Salaries', 'Loans', 'Bonus Types', 'Bonuses', 'Monthly Adjustments', 'Payroll', 'Final Settlement', 'Reports'] },
    { name: 'Petty Cash', hasDropdown: true, items: ['Categories', 'Receipts', 'Expenses', 'Reports',] },
    { name: 'Accounts', hasDropdown: true, items: ['Charts of Accounts', 'Vouchers', 'Settings', 'Ledger Statement', 'Cheque Books', 'Balance Sheet', 'Profit & Loss', 'Trial Balance', 'General Ledger', 'Year Closings', 'Reports'] },
    { name: 'Library', hasDropdown: true, items: ['Navigator', 'Book Types', 'Categories', 'Languages', 'Authors', 'Publishers', 'Editions', 'Books', 'Book Copies', 'Reservation', 'Issues Books', 'Book Returns', 'Reports',] },
    { name: 'Inventory', hasDropdown: true, items: [' Catergories', 'Brands ', 'Suppliers', 'Attributes', 'Items', 'Inventory', 'Transfers', 'Adjustments', 'Reports'] },
  ];

  return (
    <div className="w-screen">
      {/* Top Orange Bar */}
      <div className='bg-gradient-to-r from-blue-600 to-blue-700 p-1 w-screen '></div>
      <nav className="bg-gradient-to-r from-orange-500 to-orange-600 px-6 sm:px-4 py-6 w-full">
        <div className="max-w-screen-xl mx-auto flex justify-between items-center w-full">
          {/* Logo */}
          <div className="flex items-center flex-shrink-0">
            <div className="bg-white rounded-lg p-1 mr-2">
              <div className="w-6 h-6 bg-orange-500 rounded flex items-center justify-center">
                <span className="text-white font-bold text-xs">eS</span>
              </div>
            </div>
            <div className="flex items-center text-white ">
              <span className="text-lg font-bold pr-2">eSchool</span>
              <span className="text-base hidden sm:inline pl-2 border-l-2 border-white 
      h-6 flex items-center">
                Administration Area
              </span>
            </div>
          </div>

          {/* Right side */}
          <div className="flex items-center text-white space-x-2">
            <span className="mr-2 text-base hidden md:block truncate">
              Welcome, Administrator
            </span>

            {/* Account + Logout inline */}
            <div className="flex space-x-2">
              <button className="hover:bg-orange-600 px-2 py-1 rounded text-base flex items-center gap-1">
                <User className="w-4 h-4" />
                Account
              </button>
              <button className="hover:bg-orange-600 px-2 py-1 rounded text-base flex items-center gap-1">
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Blue Menu */}
      <nav className="bg-gradient-to-r from-blue-600 to-blue-700 shadow-lg w-full">
        <div className="max-w-screen-xl ">
          {/* Hamburger for mobile */}
          <div className="flex md:hidden justify-between items-center px-2 py-3">
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="text-white flex items-center gap-1"
            >
              <Menu className="w-5 h-5" />
              Menu
            </button>
          </div>

          {/* Desktop menu */}
          <div className="hidden md:flex items-center w-full">
            
            {/* Nav Items distributed */}
            {navigationItems.map((item, index) => {
              // define your unique key for this item here:
              const key = item.name || item.icon?.name || index;

              return (
                <div key={index} className="relative flex-1">
                  <button
                    onClick={() => {
                      if (item.hasDropdown) {
                        toggleDropdown(key); // use the key you just defined
                      }
                    }}
                    className="
          w-full flex justify-center items-center px-2 py-4
          text-white text-sm hover:bg-blue-800
          transition-colors focus:outline-none whitespace-nowrap
        "
                  >
                    {item.icon && <item.icon className="w-5 h-5" />}
                    {item.name && <span className="ml-1">{item.name}</span>}

                    {item.hasDropdown && item.name && (
                      <span
                        className={`ml-1 transition-transform ${activeDropdown === key ? 'rotate-180' : ''
                          }`}
                      >
                        ▼
                      </span>
                    )}
                  </button>

                  {/* Dropdown */}
                  {activeDropdown === key && (
                    <div className="absolute left-0 bg-gradient-to-r from-orange-500 to-orange-600 text-xs z-50">
                      {item.items.map((subItem, i) => (
                        <div
                          key={i}
                          className="px-2 py-1 hover:bg-gray-100 whitespace-nowrap"
                        >
                          {subItem}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

          </div>

          {/* Mobile menu items */}
          {mobileOpen && (
            <div className="md:hidden flex flex-col bg-blue-700">
              {/* Top fixed icons */}
              <div className="flex  flex-col gap-2 px-4 py-1 text-white ">
                <Home className="w-5 h-5" />
                <Settings className="w-5 h-5" />
                <Layers className="w-5 h-5" />

              </div>

              {/* Dynamic items */}
              {navigationItems.map((item, index) => (
                <div key={index} className="flex flex-col">
                  {/* Main row */}
                  <button
                    onClick={() => toggleDropdown(item.name)}
                    className="text-left flex items-center justify-between px-4 py-3 text-white hover:bg-blue-800 text-sm"
                  >
                    <span>{item.name}</span>
                    {item.hasDropdown && (
                      <span
                        className={`ml-2 transition-transform ${activeDropdown === item.name ? 'rotate-180' : ''
                          }`}
                      >
                        ▼
                      </span>
                    )}
                  </button>

                  {/* Submenu */}
                  {activeDropdown === item.name && item.items && (
                    <div className="flex flex-col bg-blue-600">
                      {item.items.map((subItem, i) => (
                        <div
                          key={i}
                          className="px-6 py-2 text-white text-xs hover:bg-blue-800"
                        >
                          {subItem}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

        </div>
      </nav>
      <div className='bg-gradient-to-r from-orange-500 to-orange-600 p-1 w-screen '></div>

      {/* Click outside to close */}
      {activeDropdown && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setActiveDropdown(null)}
        ></div>
      )}

      <style jsx>{`
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
};

export default Navbar;
