import { NavLink } from 'react-router-dom';
import { 
  FiImage, 
  FiMonitor, 
  FiFileText, 
} from 'react-icons/fi';

const navItems = [
  { path: '/client/media', icon: FiImage, label: 'My Media' },
  { path: '/client/campaigns', icon: FiMonitor, label: 'Campaigns' },
  { path: '/client/invoices', icon: FiFileText, label: 'Invoices' },
  // Profile disabled for now
  // { path: '/client/profile', icon: FiSettings, label: 'Profile' },
];

export const Sidebar = () => {
  return (
    <aside className="w-64 bg-gradient-to-b from-gray-50 to-white min-h-screen border-r border-gray-200 shadow-sm">
      <nav className="p-4 space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
                  isActive
                    ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg shadow-blue-500/50'
                    : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <Icon className={`w-5 h-5 transition-transform duration-200 ${isActive ? 'scale-110' : 'group-hover:scale-110'}`} />
                  <span className="font-semibold">{item.label}</span>
                </>
              )}
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
};
