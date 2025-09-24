import React, { useState } from 'react';
import { Home, Settings, Menu, User, LogOut } from 'lucide-react';

const Navbar = () => {
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const toggleDropdown = (menu) => {
    setActiveDropdown(activeDropdown === menu ? null : menu);
  };

  const navigationItems = [
    { name: 'Students', hasDropdown: true, items: ['All Students', 'Add Student', 'Student Reports', 'Bulk Import'] },
    { name: 'Billing', hasDropdown: true, items: ['Invoice Management', 'Payment Records', 'Fee Structure', 'Reports'] },
    { name: 'Exams', hasDropdown: true, items: ['Create Exam', 'Exam Schedule', 'Results', 'Grade Reports'] },
    { name: 'Timetable', hasDropdown: true, items: ['Class Schedule', 'Teacher Schedule', 'Room Allocation'] },
    { name: 'eCalendar', hasDropdown: true, items: ['Academic Calendar', 'Events', 'Holidays'] },
    { name: 'HR', hasDropdown: true, items: ['Staff Management', 'Attendance', 'Payroll'] },
    { name: 'Payroll', hasDropdown: true, items: ['Salary Processing', 'Tax Management', 'Reports'] },
    { name: 'Petty Cash', hasDropdown: true, items: ['Cash Entries', 'Reports', 'Balance'] },
    { name: 'Accounts', hasDropdown: true, items: ['Transactions', 'Balance Sheet', 'Reports'] },
    { name: 'Library', hasDropdown: true, items: ['Books', 'Issue/Return', 'Members'] },
    { name: 'Inventory', hasDropdown: true, items: ['Items', 'Stock', 'Orders'] },
  ];

  return (
    <div className="w-screen">
      {/* Top Orange Bar */}
      <nav className="bg-gradient-to-r from-orange-500 to-orange-600 px-2 sm:px-4 py-2 w-full">
        <div className="max-w-screen-xl mx-auto flex justify-between items-center w-full">
          {/* Logo */}
          <div className="flex items-center flex-shrink-0">
            <div className="bg-white rounded-lg p-1 mr-2">
              <div className="w-6 h-6 bg-orange-500 rounded flex items-center justify-center">
                <span className="text-white font-bold text-xs">eS</span>
              </div>
            </div>
            <div className="text-white">
              <span className="text-lg font-bold">eSchool</span>
              <span className="ml-2 text-sm hidden sm:inline">
                Administration Area
              </span>
            </div>
          </div>

          {/* Right side */}
          <div className="flex items-center text-white space-x-2">
            <span className="mr-2 text-xs hidden md:block truncate">
              Welcome, Administrator
            </span>

            {/* Account + Logout inline */}
            <div className="flex space-x-2">
              <button className="hover:bg-orange-600 px-2 py-1 rounded text-xs flex items-center gap-1">
                <User className="w-3 h-3" />
                Account
              </button>
              <button className="hover:bg-orange-600 px-2 py-1 rounded text-xs flex items-center gap-1">
                <LogOut className="w-3 h-3" />
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Blue Menu */}
      <nav className="bg-gradient-to-r from-blue-600 to-blue-700 shadow-lg w-full">
        <div className="max-w-screen-xl mx-auto">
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
            {/* First 3 icons fixed */}
            <div className="flex items-center px-3 py-3 flex-shrink-0">
              <Home className="w-5 h-5 text-white" />
            </div>
            <div className="flex items-center px-3 py-3 flex-shrink-0">
              <Settings className="w-5 h-5 text-white" />
            </div>

            {/* Nav Items distributed */}
            {navigationItems.map((item, index) => (
              <div key={index} className="relative flex-1">
                <button
                  onClick={() => toggleDropdown(item.name)}
                  className="
                    w-full flex justify-center items-center px-2 py-4
                    text-white text-sm hover:bg-blue-800
                    transition-colors focus:outline-none whitespace-nowrap
                  "
                >
                  {item.name}
                  {item.hasDropdown && (
                    <span
                      className={`ml-1 transition-transform ${activeDropdown === item.name ? 'rotate-180' : ''
                        }`}
                    >
                      ▼
                    </span>
                  )}
                </button>
                {/* Dropdown */}
                {activeDropdown === item.name && (
                  <div className="absolute left-0 mt-1 bg-white text-black rounded shadow-lg z-50">
                    {item.items.map((subItem, i) => (
                      <div
                        key={i}
                        className="px-4 py-2 hover:bg-gray-100 whitespace-nowrap"
                      >
                        {subItem}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Mobile menu items */}
          {mobileOpen && (
            <div className="md:hidden flex flex-col bg-blue-700">
                {/* add Home + Settings at top */}
                <div className="flex flex-col gap-4 px-4 py-3 text-white border-b border-blue-600">
                  <Home className="w-5 h-5" />
                  <Settings className="w-5 h-5" />
                </div>
                {navigationItems.map((item, index) => (
                  <button
                    key={index}
                    onClick={() => toggleDropdown(item.name)}
                    className="text-left px-4 py-3 text-white hover:bg-blue-800 text-sm"
                  >
                    {item.name}
                  </button>
                ))}
              </div>
          )}
            </div>
      </nav>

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
