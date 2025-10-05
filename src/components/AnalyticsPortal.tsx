import { BarChart3, TrendingUp, Users, MapPin, Download, Calendar } from 'lucide-react';

export default function AnalyticsPortal() {
  const impactScores = [
    { area: 'Agriculture', score: 87, beneficiaries: 34567, change: '+12%' },
    { area: 'Education', score: 92, beneficiaries: 28934, change: '+18%' },
    { area: 'Health', score: 85, beneficiaries: 21456, change: '+8%' },
    { area: 'Livelihood', score: 79, beneficiaries: 18923, change: '+15%' },
  ];

  const districtData = [
    { name: 'Lucknow', beneficiaries: 23456, funds: 15.5, projects: 45 },
    { name: 'Jaipur', beneficiaries: 19234, funds: 12.3, projects: 38 },
    { name: 'Ahmedabad', beneficiaries: 17890, funds: 11.8, projects: 32 },
    { name: 'Patna', beneficiaries: 15432, funds: 9.7, projects: 28 },
  ];

  const trends = [
    { month: 'Jan', enrollments: 2340, funds: 8.5 },
    { month: 'Feb', enrollments: 2680, funds: 9.2 },
    { month: 'Mar', enrollments: 3120, funds: 10.8 },
    { month: 'Apr', enrollments: 2890, funds: 9.9 },
    { month: 'May', enrollments: 3450, funds: 12.1 },
    { month: 'Jun', enrollments: 3780, funds: 13.6 },
  ];

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-amber-600 via-orange-600 to-rose-600 rounded-2xl p-8 text-white shadow-2xl">
        <h1 className="text-3xl font-bold mb-2">Analytics & Impact Portal</h1>
        <p className="text-amber-100">Data-driven insights for scheme performance</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-800">Impact Scorecards</h2>
            <Download className="w-5 h-5 text-gray-600 cursor-pointer hover:text-amber-600" />
          </div>
          <div className="space-y-4">
            {impactScores.map((item, index) => (
              <div
                key={index}
                className="relative bg-gradient-to-r from-amber-50 to-orange-50 rounded-lg p-4 border-2 border-amber-200"
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-bold text-gray-800">{item.area}</h3>
                  <span className="text-green-600 text-sm font-semibold flex items-center gap-1">
                    <TrendingUp className="w-4 h-4" />
                    {item.change}
                  </span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm text-gray-600">Impact Score</span>
                      <span className="text-lg font-bold text-gray-800">{item.score}%</span>
                    </div>
                    <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-green-500 to-emerald-500"
                        style={{ width: `${item.score}%` }}
                      ></div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-gray-800">{(item.beneficiaries / 1000).toFixed(1)}K</p>
                    <p className="text-xs text-gray-600">Beneficiaries</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-6">District-wise Heatmap</h2>
          <div className="space-y-3">
            {districtData.map((district, index) => (
              <div
                key={index}
                className="relative p-4 rounded-lg border-2 border-gray-200 hover:border-amber-500 transition-all cursor-pointer"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <MapPin className="w-5 h-5 text-amber-600" />
                    <h3 className="font-bold text-gray-800">{district.name}</h3>
                  </div>
                  <span className="text-sm font-semibold text-gray-600">{district.projects} projects</span>
                </div>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <p className="text-gray-600">Beneficiaries</p>
                    <p className="text-lg font-bold text-gray-800">{(district.beneficiaries / 1000).toFixed(1)}K</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Funds Disbursed</p>
                    <p className="text-lg font-bold text-green-600">₹{district.funds} Cr</p>
                  </div>
                </div>
                <div
                  className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-amber-500 to-orange-500 rounded"
                  style={{ width: `${(district.beneficiaries / 25000) * 100}%` }}
                ></div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-800">Enrollment & Fund Trends</h2>
          <button className="flex items-center gap-2 px-4 py-2 bg-amber-600 text-white rounded-lg font-medium hover:bg-amber-700 transition-colors">
            <Calendar className="w-4 h-4" />
            Last 6 Months
          </button>
        </div>
        <div className="grid grid-cols-6 gap-4">
          {trends.map((month, index) => (
            <div key={index} className="text-center">
              <div className="mb-3">
                <div className="relative h-32 bg-gray-100 rounded-lg overflow-hidden">
                  <div
                    className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-blue-500 to-blue-400"
                    style={{ height: `${(month.enrollments / 4000) * 100}%` }}
                  ></div>
                </div>
                <p className="text-xs text-gray-600 mt-1">{month.enrollments}</p>
              </div>
              <div className="mb-2">
                <div className="relative h-24 bg-gray-100 rounded-lg overflow-hidden">
                  <div
                    className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-green-500 to-green-400"
                    style={{ height: `${(month.funds / 15) * 100}%` }}
                  ></div>
                </div>
                <p className="text-xs text-gray-600 mt-1">₹{month.funds} Cr</p>
              </div>
              <p className="font-semibold text-gray-800 text-sm">{month.month}</p>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-center gap-8 mt-6 pt-4 border-t border-gray-200">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-blue-500 rounded"></div>
            <span className="text-sm text-gray-700">Enrollments</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-green-500 rounded"></div>
            <span className="text-sm text-gray-700">Funds (Cr)</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <Users className="w-12 h-12 opacity-80" />
            <TrendingUp className="w-6 h-6" />
          </div>
          <h3 className="text-3xl font-bold mb-1">98.2%</h3>
          <p className="text-blue-100">Beneficiary Satisfaction</p>
        </div>

        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <BarChart3 className="w-12 h-12 opacity-80" />
            <TrendingUp className="w-6 h-6" />
          </div>
          <h3 className="text-3xl font-bold mb-1">87.5%</h3>
          <p className="text-green-100">Scheme Effectiveness</p>
        </div>

        <div className="bg-gradient-to-br from-amber-500 to-orange-600 rounded-xl p-6 text-white shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <MapPin className="w-12 h-12 opacity-80" />
            <TrendingUp className="w-6 h-6" />
          </div>
          <h3 className="text-3xl font-bold mb-1">124</h3>
          <p className="text-amber-100">Districts Covered</p>
        </div>
      </div>

      <div className="bg-gradient-to-r from-amber-100 via-orange-100 to-rose-100 rounded-xl p-6 border-2 border-amber-300">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Export Detailed Reports</h3>
            <p className="text-gray-700">Download comprehensive analytics in various formats</p>
          </div>
          <button className="px-6 py-3 bg-gradient-to-r from-amber-600 to-orange-600 text-white rounded-lg font-semibold hover:from-amber-700 hover:to-orange-700 transition-all flex items-center gap-2 shadow-lg">
            <Download className="w-5 h-5" />
            Download Report
          </button>
        </div>
      </div>
    </div>
  );
}
