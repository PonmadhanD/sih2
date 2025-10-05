import { useState } from 'react';
import {
  LayoutDashboard, Users, Briefcase, GraduationCap,
  FileText, BarChart3, Settings, LogOut, Bell,
  Wheat, Heart, Home as HomeIcon, Wrench, Building,
  TrendingUp, CheckCircle, Clock, AlertCircle
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import HomePage from './HomePage';
import BeneficiaryOnboarding from './BeneficiaryOnboarding';
import BeneficiaryDashboard from './BeneficiaryDashboard';
import ProjectManagement from './ProjectManagement';
import SkillModule from './SkillModule';
import EnumeratorMobile from './EnumeratorMobile';
import AnalyticsPortal from './AnalyticsPortal';
import ProfileSettings from './ProfileSettings';

type Page = 'home' | 'beneficiary-onboarding' | 'beneficiary-dashboard' | 'projects' | 'skills' | 'enumerator' | 'analytics' | 'settings';

export default function Dashboard() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const { user, logout } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const menuItems = [
    { id: 'home' as Page, icon: LayoutDashboard, label: 'Dashboard', roles: ['admin', 'officer', 'enumerator', 'beneficiary'] },
    { id: 'beneficiary-onboarding' as Page, icon: Users, label: 'Beneficiary Onboarding', roles: ['admin', 'officer', 'enumerator'] },
    { id: 'beneficiary-dashboard' as Page, icon: FileText, label: 'Beneficiary Records', roles: ['admin', 'officer', 'enumerator'] },
    { id: 'projects' as Page, icon: Briefcase, label: 'Projects & Funds', roles: ['admin', 'officer'] },
    { id: 'skills' as Page, icon: GraduationCap, label: 'Skill Training', roles: ['admin', 'officer', 'enumerator'] },
    { id: 'enumerator' as Page, icon: FileText, label: 'Field Survey', roles: ['enumerator'] },
    { id: 'analytics' as Page, icon: BarChart3, label: 'Analytics & Impact', roles: ['admin', 'officer'] },
    { id: 'settings' as Page, icon: Settings, label: 'Profile & Settings', roles: ['admin', 'officer', 'enumerator', 'beneficiary'] },
  ];

  const visibleMenuItems = menuItems.filter(item => item.roles.includes(user?.role || ''));

  const renderPage = () => {
    switch (currentPage) {
      case 'home': return <HomePage />;
      case 'beneficiary-onboarding': return <BeneficiaryOnboarding />;
      case 'beneficiary-dashboard': return <BeneficiaryDashboard />;
      case 'projects': return <ProjectManagement />;
      case 'skills': return <SkillModule />;
      case 'enumerator': return <EnumeratorMobile />;
      case 'analytics': return <AnalyticsPortal />;
      case 'settings': return <ProfileSettings />;
      default: return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50 flex">
      <aside className={`${sidebarOpen ? 'w-64' : 'w-20'} bg-white shadow-xl transition-all duration-300 flex flex-col border-r-4 border-amber-600`}>
        <div className="p-6 bg-gradient-to-r from-amber-600 via-orange-600 to-rose-600 text-white relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <svg className="w-full h-full" viewBox="0 0 100 100">
              <pattern id="mandala" x="0" y="0" width="50" height="50" patternUnits="userSpaceOnUse">
                <circle cx="25" cy="25" r="20" fill="none" stroke="currentColor" strokeWidth="0.5" />
                <circle cx="25" cy="25" r="15" fill="none" stroke="currentColor" strokeWidth="0.5" />
                <circle cx="25" cy="25" r="10" fill="none" stroke="currentColor" strokeWidth="0.5" />
              </pattern>
              <rect width="100" height="100" fill="url(#mandala)" />
            </svg>
          </div>
          <div className="relative">
            <h1 className={`font-bold ${sidebarOpen ? 'text-xl' : 'text-sm'} transition-all`}>
              {sidebarOpen ? 'Seva Portal' : 'SP'}
            </h1>
            {sidebarOpen && <p className="text-xs text-amber-100 mt-1">Scheme Management</p>}
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {visibleMenuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setCurrentPage(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                currentPage === item.id
                  ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-lg'
                  : 'text-gray-700 hover:bg-amber-50'
              }`}
            >
              <item.icon className="w-5 h-5 flex-shrink-0" />
              {sidebarOpen && <span className="text-sm font-medium">{item.label}</span>}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-gray-200">
          <button
            onClick={logout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-red-600 hover:bg-red-50 transition-all"
          >
            <LogOut className="w-5 h-5" />
            {sidebarOpen && <span className="text-sm font-medium">Logout</span>}
          </button>
        </div>
      </aside>

      <main className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-white shadow-md border-b-2 border-amber-200">
          <div className="flex items-center justify-between px-8 py-4">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <LayoutDashboard className="w-5 h-5 text-gray-600" />
              </button>
              <div>
                <h2 className="text-xl font-bold text-gray-800">Welcome, {user?.full_name}</h2>
                <p className="text-sm text-gray-600 capitalize">{user?.role} Portal</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <button className="relative p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <Bell className="w-5 h-5 text-gray-600" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
              <div className="flex items-center gap-3 pl-4 border-l border-gray-300">
                <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-orange-500 rounded-full flex items-center justify-center text-white font-semibold">
                  {user?.full_name.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-800">{user?.full_name}</p>
                  <p className="text-xs text-gray-600">{user?.district}</p>
                </div>
              </div>
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-8">
          {renderPage()}
        </div>
      </main>
    </div>
  );
}
