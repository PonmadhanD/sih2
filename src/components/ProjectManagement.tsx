import { useState } from 'react';
import { Briefcase, Plus, Clock, CheckCircle, DollarSign, Calendar, TrendingUp } from 'lucide-react';

export default function ProjectManagement() {
  const [selectedProject, setSelectedProject] = useState<string | null>(null);

  const projects = [
    {
      id: 'PRJ001',
      name: 'Rural Livelihood Enhancement',
      schemeArea: 'livelihood',
      district: 'Lucknow',
      budgetAllocated: 50000000,
      budgetUtilized: 32500000,
      status: 'active',
      approvalStatus: 'approved',
      startDate: '2024-01-15',
      endDate: '2024-12-31',
      milestones: [
        { title: 'Project Kickoff', status: 'completed', date: '2024-01-15', progress: 100 },
        { title: 'Beneficiary Selection', status: 'completed', date: '2024-02-28', progress: 100 },
        { title: 'Training Programs', status: 'in_progress', date: '2024-08-30', progress: 75 },
        { title: 'Equipment Distribution', status: 'pending', date: '2024-10-15', progress: 0 },
        { title: 'Final Assessment', status: 'pending', date: '2024-12-20', progress: 0 },
      ],
      fundReleases: [
        { type: 'Initial', amount: 15000000, status: 'released', date: '2024-01-15' },
        { type: 'Milestone', amount: 17500000, status: 'released', date: '2024-05-10' },
        { type: 'Milestone', amount: 10000000, status: 'pending', date: null },
      ],
    },
    {
      id: 'PRJ002',
      name: 'Digital Education Initiative',
      schemeArea: 'education',
      district: 'Jaipur',
      budgetAllocated: 35000000,
      budgetUtilized: 28000000,
      status: 'active',
      approvalStatus: 'approved',
      startDate: '2024-02-01',
      endDate: '2024-11-30',
      milestones: [
        { title: 'Infrastructure Setup', status: 'completed', date: '2024-03-15', progress: 100 },
        { title: 'Teacher Training', status: 'completed', date: '2024-05-20', progress: 100 },
        { title: 'Student Enrollment', status: 'in_progress', date: '2024-09-30', progress: 85 },
      ],
      fundReleases: [
        { type: 'Initial', amount: 15000000, status: 'released', date: '2024-02-01' },
        { type: 'Milestone', amount: 13000000, status: 'released', date: '2024-06-15' },
      ],
    },
  ];

  const getSchemeColor = (area: string) => {
    const colors: Record<string, string> = {
      agriculture: 'from-green-500 to-green-600',
      education: 'from-blue-500 to-blue-600',
      health: 'from-red-500 to-red-600',
      livelihood: 'from-purple-500 to-purple-600',
      infrastructure: 'from-orange-500 to-orange-600',
    };
    return colors[area] || 'from-gray-500 to-gray-600';
  };

  const formatCurrency = (amount: number) => {
    return `₹${(amount / 10000000).toFixed(2)} Cr`;
  };

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-amber-600 via-orange-600 to-rose-600 rounded-2xl p-8 text-white shadow-2xl">
        <h1 className="text-3xl font-bold mb-2">Project & Funds Management</h1>
        <p className="text-amber-100">Track project milestones and fund disbursements</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {projects.map((project) => (
          <div
            key={project.id}
            onClick={() => setSelectedProject(project.id)}
            className="bg-white rounded-xl shadow-lg p-6 cursor-pointer hover:shadow-2xl transition-all duration-300 border-l-4 border-amber-500"
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-sm text-gray-600 font-medium">{project.id}</p>
                <h3 className="text-xl font-bold text-gray-800 mt-1">{project.name}</h3>
              </div>
              <span className="px-3 py-1 bg-green-100 text-green-800 text-xs font-semibold rounded-full">
                {project.status}
              </span>
            </div>

            <div className="space-y-3 mb-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Budget Allocated</span>
                <span className="text-sm font-bold text-gray-800">{formatCurrency(project.budgetAllocated)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Budget Utilized</span>
                <span className="text-sm font-bold text-green-600">{formatCurrency(project.budgetUtilized)}</span>
              </div>
              <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-green-500 to-emerald-500"
                  style={{ width: `${(project.budgetUtilized / project.budgetAllocated) * 100}%` }}
                ></div>
              </div>
            </div>

            <div className="pt-3 border-t border-gray-200">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Calendar className="w-4 h-4" />
                <span>{project.startDate} to {project.endDate}</span>
              </div>
            </div>
          </div>
        ))}

        <div className="bg-gradient-to-br from-amber-100 to-orange-100 rounded-xl p-6 flex flex-col items-center justify-center border-2 border-dashed border-amber-300 cursor-pointer hover:border-amber-500 transition-all">
          <Plus className="w-12 h-12 text-amber-600 mb-3" />
          <p className="text-lg font-semibold text-gray-800">Create New Project</p>
        </div>
      </div>

      {selectedProject && (
        <div className="bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Project Timeline (Gantt View)</h2>
          <div className="space-y-4">
            {projects
              .find((p) => p.id === selectedProject)
              ?.milestones.map((milestone, index) => (
                <div key={index} className="relative">
                  <div className="flex items-center gap-4">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        milestone.status === 'completed'
                          ? 'bg-green-500'
                          : milestone.status === 'in_progress'
                          ? 'bg-amber-500'
                          : 'bg-gray-300'
                      } text-white shadow-lg`}
                    >
                      {milestone.status === 'completed' ? (
                        <CheckCircle className="w-5 h-5" />
                      ) : milestone.status === 'in_progress' ? (
                        <Clock className="w-5 h-5" />
                      ) : (
                        <span className="text-xs font-bold">{index + 1}</span>
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-semibold text-gray-800">{milestone.title}</h3>
                        <span className="text-sm text-gray-600">{milestone.date}</span>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="flex-1 h-3 bg-gray-200 rounded-full overflow-hidden">
                          <div
                            className={`h-full ${
                              milestone.status === 'completed'
                                ? 'bg-green-500'
                                : milestone.status === 'in_progress'
                                ? 'bg-amber-500'
                                : 'bg-gray-300'
                            }`}
                            style={{ width: `${milestone.progress}%` }}
                          ></div>
                        </div>
                        <span className="text-sm font-bold text-gray-700">{milestone.progress}%</span>
                      </div>
                    </div>
                  </div>
                  {index < (projects.find((p) => p.id === selectedProject)?.milestones.length || 0) - 1 && (
                    <div className="w-0.5 h-8 bg-gray-300 ml-5 my-2"></div>
                  )}
                </div>
              ))}
          </div>

          <div className="mt-8 pt-8 border-t border-gray-200">
            <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <DollarSign className="w-6 h-6 text-amber-600" />
              Fund Release Workflow
            </h3>
            <div className="space-y-3">
              {projects
                .find((p) => p.id === selectedProject)
                ?.fundReleases.map((release, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-4 bg-gradient-to-r from-amber-50 to-orange-50 rounded-lg border-2 border-amber-200"
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className={`p-3 rounded-lg ${
                          release.status === 'released' ? 'bg-green-500' : 'bg-amber-500'
                        } text-white`}
                      >
                        <DollarSign className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="font-semibold text-gray-800">{release.type} Release</p>
                        <p className="text-sm text-gray-600">
                          {release.status === 'released' ? `Released on ${release.date}` : 'Pending approval'}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xl font-bold text-gray-800">{formatCurrency(release.amount)}</p>
                      <span
                        className={`text-xs font-semibold ${
                          release.status === 'released' ? 'text-green-600' : 'text-amber-600'
                        }`}
                      >
                        {release.status}
                      </span>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
