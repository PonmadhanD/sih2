import { useState } from 'react';
import {
  Search, Filter, Download, MapPin, Eye, CheckCircle,
  XCircle, Clock, AlertCircle, Map, LayoutGrid
} from 'lucide-react';

type ViewMode = 'grid' | 'table' | 'map';
type FilterStatus = 'all' | 'pending' | 'approved' | 'rejected' | 'verified';

export default function BeneficiaryDashboard() {
  const [viewMode, setViewMode] = useState<ViewMode>('table');
  const [filterStatus, setFilterStatus] = useState<FilterStatus>('all');
  const [searchTerm, setSearchTerm] = useState('');

  const beneficiaries = [
    {
      id: 'BEN001',
      name: 'Rajesh Kumar',
      aadhar: '****-****-1234',
      district: 'Lucknow',
      category: 'OBC',
      status: 'approved',
      eligibilityScore: 85,
      enrolledDate: '2024-09-15',
      schemes: ['Agriculture', 'Livelihood'],
    },
    {
      id: 'BEN002',
      name: 'Priya Sharma',
      aadhar: '****-****-5678',
      district: 'Jaipur',
      category: 'SC',
      status: 'verified',
      eligibilityScore: 92,
      enrolledDate: '2024-09-18',
      schemes: ['Education', 'Health'],
    },
    {
      id: 'BEN003',
      name: 'Amit Patel',
      aadhar: '****-****-9012',
      district: 'Ahmedabad',
      category: 'General',
      status: 'pending',
      eligibilityScore: 65,
      enrolledDate: '2024-10-01',
      schemes: ['Skill Training'],
    },
    {
      id: 'BEN004',
      name: 'Sunita Devi',
      aadhar: '****-****-3456',
      district: 'Patna',
      category: 'ST',
      status: 'approved',
      eligibilityScore: 88,
      enrolledDate: '2024-09-22',
      schemes: ['Agriculture', 'Social Welfare'],
    },
    {
      id: 'BEN005',
      name: 'Mohammed Khan',
      aadhar: '****-****-7890',
      district: 'Hyderabad',
      category: 'OBC',
      status: 'rejected',
      eligibilityScore: 45,
      enrolledDate: '2024-09-28',
      schemes: [],
    },
  ];

  const filteredBeneficiaries = beneficiaries.filter(b => {
    const matchesSearch = b.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         b.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || b.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved': return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'verified': return <CheckCircle className="w-5 h-5 text-blue-600" />;
      case 'pending': return <Clock className="w-5 h-5 text-amber-600" />;
      case 'rejected': return <XCircle className="w-5 h-5 text-red-600" />;
      default: return <AlertCircle className="w-5 h-5 text-gray-600" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved': return 'bg-green-100 text-green-800 border-green-300';
      case 'verified': return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'pending': return 'bg-amber-100 text-amber-800 border-amber-300';
      case 'rejected': return 'bg-red-100 text-red-800 border-red-300';
      default: return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-amber-600 via-orange-600 to-rose-600 rounded-2xl p-8 text-white shadow-2xl relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" viewBox="0 0 100 100">
            <pattern id="beneficiary-pattern" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
              <circle cx="10" cy="10" r="2" fill="currentColor" />
            </pattern>
            <rect width="100" height="100" fill="url(#beneficiary-pattern)" />
          </svg>
        </div>
        <div className="relative">
          <h1 className="text-3xl font-bold mb-2">Beneficiary Records</h1>
          <p className="text-amber-100">Manage and track enrolled beneficiaries</p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">
          <div className="flex-1 flex gap-4">
            <div className="flex-1 relative">
              <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search by name or ID..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-lg focus:border-amber-500 focus:outline-none"
              />
            </div>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value as FilterStatus)}
              className="px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-amber-500 focus:outline-none"
            >
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="approved">Approved</option>
              <option value="verified">Verified</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setViewMode('table')}
              className={`p-3 rounded-lg transition-colors ${
                viewMode === 'table'
                  ? 'bg-amber-100 text-amber-600'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              <Filter className="w-5 h-5" />
            </button>
            <button
              onClick={() => setViewMode('grid')}
              className={`p-3 rounded-lg transition-colors ${
                viewMode === 'grid'
                  ? 'bg-amber-100 text-amber-600'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              <LayoutGrid className="w-5 h-5" />
            </button>
            <button
              onClick={() => setViewMode('map')}
              className={`p-3 rounded-lg transition-colors ${
                viewMode === 'map'
                  ? 'bg-amber-100 text-amber-600'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              <Map className="w-5 h-5" />
            </button>
            <button className="px-4 py-3 bg-gradient-to-r from-amber-600 to-orange-600 text-white rounded-lg font-medium hover:from-amber-700 hover:to-orange-700 transition-all flex items-center gap-2 shadow-lg ml-2">
              <Download className="w-5 h-5" />
              Export
            </button>
          </div>
        </div>

        {viewMode === 'table' && (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gradient-to-r from-amber-50 to-orange-50 border-b-2 border-amber-200">
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-800">ID</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-800">Name</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-800">District</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-800">Category</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-800">Score</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-800">Status</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-800">Enrolled</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-800">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredBeneficiaries.map((beneficiary, index) => (
                  <tr
                    key={beneficiary.id}
                    className="border-b border-gray-100 hover:bg-amber-50 transition-colors"
                  >
                    <td className="px-6 py-4 text-sm font-medium text-gray-800">{beneficiary.id}</td>
                    <td className="px-6 py-4">
                      <div>
                        <p className="text-sm font-semibold text-gray-800">{beneficiary.name}</p>
                        <p className="text-xs text-gray-600">{beneficiary.aadhar}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-700">{beneficiary.district}</td>
                    <td className="px-6 py-4">
                      <span className="inline-flex px-3 py-1 bg-blue-100 text-blue-800 text-xs font-semibold rounded-full">
                        {beneficiary.category}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-16 h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div
                            className={`h-full ${
                              beneficiary.eligibilityScore >= 70 ? 'bg-green-500' :
                              beneficiary.eligibilityScore >= 50 ? 'bg-amber-500' : 'bg-red-500'
                            }`}
                            style={{ width: `${beneficiary.eligibilityScore}%` }}
                          ></div>
                        </div>
                        <span className="text-sm font-semibold text-gray-700">
                          {beneficiary.eligibilityScore}%
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center gap-1 px-3 py-1 text-xs font-semibold rounded-lg border-2 ${getStatusColor(beneficiary.status)}`}>
                        {getStatusIcon(beneficiary.status)}
                        <span className="capitalize">{beneficiary.status}</span>
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-700">{beneficiary.enrolledDate}</td>
                    <td className="px-6 py-4">
                      <button className="p-2 hover:bg-amber-100 rounded-lg transition-colors">
                        <Eye className="w-5 h-5 text-gray-600" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {viewMode === 'grid' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredBeneficiaries.map((beneficiary) => (
              <div
                key={beneficiary.id}
                className="bg-gradient-to-br from-white to-amber-50 rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border-2 border-amber-100 relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-20 h-20 opacity-5 transform translate-x-4 -translate-y-4">
                  <MapPin className="w-full h-full" />
                </div>
                <div className="relative">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <p className="text-sm font-semibold text-gray-600">{beneficiary.id}</p>
                      <h3 className="text-xl font-bold text-gray-800 mt-1">{beneficiary.name}</h3>
                    </div>
                    <span className={`inline-flex items-center gap-1 px-3 py-1 text-xs font-semibold rounded-lg border-2 ${getStatusColor(beneficiary.status)}`}>
                      {getStatusIcon(beneficiary.status)}
                    </span>
                  </div>
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-sm">
                      <MapPin className="w-4 h-4 text-gray-500" />
                      <span className="text-gray-700">{beneficiary.district}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Category:</span>
                      <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs font-semibold rounded">
                        {beneficiary.category}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Score:</span>
                      <span className="text-sm font-bold text-gray-800">{beneficiary.eligibilityScore}%</span>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1 mb-4">
                    {beneficiary.schemes.map((scheme, idx) => (
                      <span key={idx} className="px-2 py-1 bg-amber-100 text-amber-800 text-xs rounded">
                        {scheme}
                      </span>
                    ))}
                  </div>
                  <button className="w-full bg-gradient-to-r from-amber-600 to-orange-600 text-white py-2 rounded-lg text-sm font-medium hover:from-amber-700 hover:to-orange-700 transition-all flex items-center justify-center gap-2">
                    <Eye className="w-4 h-4" />
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {viewMode === 'map' && (
          <div className="bg-gradient-to-br from-blue-50 to-green-50 rounded-xl p-12 text-center border-2 border-blue-200">
            <MapPin className="w-16 h-16 text-blue-600 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-gray-800 mb-2">Impact Map View</h3>
            <p className="text-gray-600 mb-6">
              Geographic distribution of beneficiaries across districts
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto">
              <div className="bg-white p-4 rounded-lg shadow">
                <p className="text-2xl font-bold text-blue-600">45</p>
                <p className="text-sm text-gray-600">Lucknow</p>
              </div>
              <div className="bg-white p-4 rounded-lg shadow">
                <p className="text-2xl font-bold text-green-600">32</p>
                <p className="text-sm text-gray-600">Jaipur</p>
              </div>
              <div className="bg-white p-4 rounded-lg shadow">
                <p className="text-2xl font-bold text-amber-600">28</p>
                <p className="text-sm text-gray-600">Ahmedabad</p>
              </div>
              <div className="bg-white p-4 rounded-lg shadow">
                <p className="text-2xl font-bold text-purple-600">19</p>
                <p className="text-sm text-gray-600">Patna</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
