import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, FileText, Lightbulb, HelpCircle } from 'lucide-react';

const Sidebar = () => {
  const location = useLocation();

  const menuItems = [
    { path: '/', title: 'MRI Scan Analysis', icon: <Home className="w-5 h-5" /> },
    { path: '/reports', title: 'Diagnostic Reports', icon: <FileText className="w-5 h-5" /> },
    { path: '/insights', title: 'Treatment Insights', icon: <Lightbulb className="w-5 h-5" /> },
    { path: '/support', title: 'Support Center', icon: <HelpCircle className="w-5 h-5" /> },
  ];

  return (
    <div className="w-64 bg-white border-r border-gray-200 min-h-screen flex flex-col">
      <div className="flex-1 py-8 flex flex-col gap-2 px-4">
        {menuItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
              location.pathname === item.path
                ? 'bg-blue-50 text-blue-700 font-medium'
                : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
            }`}
          >
            {item.icon}
            <span>{item.title}</span>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Sidebar;