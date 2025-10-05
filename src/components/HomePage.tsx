import {
  Users, Briefcase, GraduationCap, TrendingUp,
  Wheat, Heart, Home, Wrench, Building, HandHeart,
  CheckCircle, Clock, AlertCircle, DollarSign
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export default function HomePage() {
  const { user } = useAuth();

  const stats = [
    { label: 'Total Beneficiaries', value: '1,24,567', change: '+12.5%', icon: Users, color: 'from-blue-500 to-blue-600' },
    { label: 'Active Projects', value: '342', change: '+8.2%', icon: Briefcase, color: 'from-green-500 to-green-600' },
    { label: 'Funds Disbursed', value: '₹45.2 Cr', change: '+15.3%', icon: DollarSign, color: 'from-amber-500 to-orange-600' },
    { label: 'Skills Completed', value: '8,432', change: '+22.1%', icon: GraduationCap, color: 'from-purple-500 to-purple-600' },
  ];

  const schemeAreas = [
    { name: 'Agriculture', icon: Wheat, count: 34567, color: 'bg-green-500', bgGradient: 'from-green-50 to-green-100', borderColor: 'border-green-300' },
    { name: 'Education', icon: GraduationCap, count: 28934, color: 'bg-blue-500', bgGradient: 'from-blue-50 to-blue-100', borderColor: 'border-blue-300' },
    { name: 'Health', icon: Heart, count: 21456, color: 'bg-red-500', bgGradient: 'from-red-50 to-red-100', borderColor: 'border-red-300' },
    { name: 'Livelihood', icon: HandHeart, count: 18923, color: 'bg-purple-500', bgGradient: 'from-purple-50 to-purple-100', borderColor: 'border-purple-300' },
    { name: 'Infrastructure', icon: Building, count: 12345, color: 'bg-orange-500', bgGradient: 'from-orange-50 to-orange-100', borderColor: 'border-orange-300' },
    { name: 'Social Welfare', icon: Home, count: 8342, color: 'bg-pink-500', bgGradient: 'from-pink-50 to-pink-100', borderColor: 'border-pink-300' },
  ];

  const recentActivity = [
    { title: 'New beneficiary approved', status: 'success', time: '5 mins ago', icon: CheckCircle },
    { title: 'Project milestone completed', status: 'success', time: '23 mins ago', icon: CheckCircle },
    { title: 'Fund release pending approval', status: 'warning', time: '1 hour ago', icon: Clock },
    { title: 'Document verification required', status: 'alert', time: '2 hours ago', icon: AlertCircle },
  ];

  return (
    <div className="space-y-8">
      <div className="bg-gradient-to-r from-amber-600 via-orange-600 to-rose-600 rounded-2xl p-8 text-white shadow-2xl relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" viewBox="0 0 100 100">
            <defs>
              <pattern id="lotus" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M20,5 Q25,10 20,15 Q15,10 20,5 M20,15 Q25,20 20,25 Q15,20 20,15 M20,25 Q25,30 20,35 Q15,30 20,25"
                      fill="none" stroke="currentColor" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100" height="100" fill="url(#lotus)" />
          </svg>
        </div>
        <div className="relative">
          <h1 className="text-4xl font-bold mb-2">Seva Portal Dashboard</h1>
          <p className="text-amber-100 text-lg">Empowering Communities Through Digital Governance</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border-l-4 border-amber-500 relative group"
          >
            <div className="absolute top-0 right-0 w-20 h-20 opacity-5 transform translate-x-4 -translate-y-4">
              <stat.icon className="w-full h-full" />
            </div>
            <div className="p-6 relative">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-xl bg-gradient-to-br ${stat.color} text-white shadow-lg`}>
                  <stat.icon className="w-6 h-6" />
                </div>
                <span className="text-green-600 text-sm font-semibold flex items-center gap-1">
                  <TrendingUp className="w-4 h-4" />
                  {stat.change}
                </span>
              </div>
              <h3 className="text-3xl font-bold text-gray-800 mb-1">{stat.value}</h3>
              <p className="text-gray-600 text-sm font-medium">{stat.label}</p>
            </div>
            <div className="h-1 bg-gradient-to-r from-amber-400 to-orange-400 transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
          </div>
        ))}
      </div>

      <div>
        <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-3">
          <div className="w-1 h-8 bg-gradient-to-b from-amber-500 to-orange-500 rounded"></div>
          Scheme Areas
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {schemeAreas.map((area, index) => (
            <div
              key={index}
              className={`bg-gradient-to-br ${area.bgGradient} rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border-2 ${area.borderColor} cursor-pointer group relative overflow-hidden`}
            >
              <div className="absolute top-0 right-0 w-32 h-32 opacity-5 transform translate-x-8 -translate-y-8">
                <area.icon className="w-full h-full" />
              </div>
              <div className="relative">
                <div className={`inline-flex p-4 ${area.color} text-white rounded-xl shadow-lg mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <area.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">{area.name}</h3>
                <p className="text-3xl font-bold text-gray-700">{area.count.toLocaleString()}</p>
                <p className="text-sm text-gray-600 mt-1">Beneficiaries enrolled</p>
              </div>
              <div className="absolute bottom-0 right-0 w-16 h-16">
                <svg viewBox="0 0 100 100" className="w-full h-full opacity-10">
                  <path d="M0,100 L100,100 L100,0 Z" fill={`url(#${area.name}-gradient)`} />
                  <defs>
                    <linearGradient id={`${area.name}-gradient`}>
                      <stop offset="0%" stopColor="currentColor" />
                      <stop offset="100%" stopColor="transparent" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
            <div className="w-1 h-6 bg-gradient-to-b from-amber-500 to-orange-500 rounded"></div>
            Recent Activity
          </h3>
          <div className="space-y-4">
            {recentActivity.map((activity, index) => (
              <div key={index} className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                <div className={`p-2 rounded-lg ${
                  activity.status === 'success' ? 'bg-green-100 text-green-600' :
                  activity.status === 'warning' ? 'bg-amber-100 text-amber-600' :
                  'bg-red-100 text-red-600'
                }`}>
                  <activity.icon className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-gray-800">{activity.title}</p>
                  <p className="text-sm text-gray-600">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-br from-amber-500 via-orange-500 to-rose-500 rounded-xl shadow-lg p-6 text-white relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <svg className="w-full h-full" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="0.5" />
              <circle cx="50" cy="50" r="30" fill="none" stroke="currentColor" strokeWidth="0.5" />
              <circle cx="50" cy="50" r="20" fill="none" stroke="currentColor" strokeWidth="0.5" />
              <circle cx="50" cy="50" r="10" fill="none" stroke="currentColor" strokeWidth="0.5" />
            </svg>
          </div>
          <div className="relative">
            <h3 className="text-xl font-bold mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <button className="w-full bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white py-3 px-4 rounded-lg font-medium transition-all text-left">
                + Add New Beneficiary
              </button>
              <button className="w-full bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white py-3 px-4 rounded-lg font-medium transition-all text-left">
                + Create Project
              </button>
              <button className="w-full bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white py-3 px-4 rounded-lg font-medium transition-all text-left">
                + Schedule Training
              </button>
              <button className="w-full bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white py-3 px-4 rounded-lg font-medium transition-all text-left">
                View Reports
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
