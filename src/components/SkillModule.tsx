import { useState } from 'react';
import { GraduationCap, Award, Users, Calendar, Trophy, Star } from 'lucide-react';

export default function SkillModule() {
  const [selectedTab, setSelectedTab] = useState<'catalog' | 'batches' | 'leaderboard'>('catalog');

  const skills = [
    {
      id: 'SKL001',
      name: 'Mobile Repairing',
      category: 'technical',
      duration: 120,
      certification: true,
      enrolled: 145,
      maxParticipants: 30,
      description: 'Learn mobile phone diagnostics and repair techniques',
    },
    {
      id: 'SKL002',
      name: 'Tailoring & Fashion Design',
      category: 'vocational',
      duration: 180,
      certification: true,
      enrolled: 234,
      maxParticipants: 25,
      description: 'Master tailoring skills and fashion design basics',
    },
    {
      id: 'SKL003',
      name: 'Digital Marketing',
      category: 'technical',
      duration: 90,
      certification: true,
      enrolled: 189,
      maxParticipants: 40,
      description: 'Social media marketing and online business fundamentals',
    },
  ];

  const batches = [
    {
      id: 'BATCH001',
      skillName: 'Mobile Repairing',
      batchName: 'Batch A - Morning',
      startDate: '2024-11-01',
      endDate: '2024-12-20',
      location: 'Training Center, Lucknow',
      instructor: 'Rajesh Kumar',
      enrolled: 28,
      maxSeats: 30,
      status: 'scheduled',
    },
    {
      id: 'BATCH002',
      skillName: 'Tailoring & Fashion Design',
      batchName: 'Batch B - Afternoon',
      startDate: '2024-10-15',
      endDate: '2024-12-30',
      location: 'Community Hall, Jaipur',
      instructor: 'Priya Sharma',
      enrolled: 25,
      maxSeats: 25,
      status: 'ongoing',
    },
  ];

  const leaderboard = [
    { rank: 1, name: 'Amit Kumar', completedCourses: 5, certificates: 5, score: 98, badge: 'gold' },
    { rank: 2, name: 'Sunita Devi', completedCourses: 4, certificates: 4, score: 95, badge: 'silver' },
    { rank: 3, name: 'Mohammed Ali', completedCourses: 4, certificates: 3, score: 92, badge: 'bronze' },
    { rank: 4, name: 'Priya Singh', completedCourses: 3, certificates: 3, score: 89, badge: null },
    { rank: 5, name: 'Rajesh Patel', completedCourses: 3, certificates: 2, score: 85, badge: null },
  ];

  const getBadgeIcon = (badge: string | null) => {
    switch (badge) {
      case 'gold':
        return <Trophy className="w-6 h-6 text-yellow-500" />;
      case 'silver':
        return <Trophy className="w-6 h-6 text-gray-400" />;
      case 'bronze':
        return <Trophy className="w-6 h-6 text-orange-600" />;
      default:
        return <Star className="w-6 h-6 text-gray-300" />;
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-amber-600 via-orange-600 to-rose-600 rounded-2xl p-8 text-white shadow-2xl">
        <h1 className="text-3xl font-bold mb-2">Skill Training Module</h1>
        <p className="text-amber-100">Empowering beneficiaries through skill development</p>
      </div>

      <div className="bg-white rounded-xl shadow-lg">
        <div className="border-b border-gray-200">
          <div className="flex">
            <button
              onClick={() => setSelectedTab('catalog')}
              className={`flex-1 px-6 py-4 font-semibold transition-all ${
                selectedTab === 'catalog'
                  ? 'text-amber-600 border-b-4 border-amber-600'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              Skill Catalog
            </button>
            <button
              onClick={() => setSelectedTab('batches')}
              className={`flex-1 px-6 py-4 font-semibold transition-all ${
                selectedTab === 'batches'
                  ? 'text-amber-600 border-b-4 border-amber-600'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              Training Batches
            </button>
            <button
              onClick={() => setSelectedTab('leaderboard')}
              className={`flex-1 px-6 py-4 font-semibold transition-all ${
                selectedTab === 'leaderboard'
                  ? 'text-amber-600 border-b-4 border-amber-600'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              Mentor Leaderboard
            </button>
          </div>
        </div>

        <div className="p-8">
          {selectedTab === 'catalog' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {skills.map((skill) => (
                  <div
                    key={skill.id}
                    className="bg-gradient-to-br from-white to-amber-50 rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border-2 border-amber-100 relative overflow-hidden"
                  >
                    <div className="absolute top-0 right-0 w-20 h-20 opacity-5">
                      <GraduationCap className="w-full h-full" />
                    </div>
                    <div className="relative">
                      <div className="flex items-start justify-between mb-4">
                        <div className="p-3 bg-gradient-to-br from-amber-500 to-orange-500 text-white rounded-xl">
                          <GraduationCap className="w-6 h-6" />
                        </div>
                        {skill.certification && (
                          <div className="flex items-center gap-1 px-2 py-1 bg-green-100 text-green-800 rounded text-xs font-semibold">
                            <Award className="w-3 h-3" />
                            Certified
                          </div>
                        )}
                      </div>
                      <h3 className="text-xl font-bold text-gray-800 mb-2">{skill.name}</h3>
                      <p className="text-sm text-gray-600 mb-4">{skill.description}</p>
                      <div className="space-y-2 mb-4">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-600">Duration:</span>
                          <span className="font-semibold text-gray-800">{skill.duration} hours</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-600">Category:</span>
                          <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs font-semibold capitalize">
                            {skill.category}
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-600">Enrolled:</span>
                          <span className="font-semibold text-gray-800">{skill.enrolled} total</span>
                        </div>
                      </div>
                      <button className="w-full bg-gradient-to-r from-amber-600 to-orange-600 text-white py-2 rounded-lg text-sm font-medium hover:from-amber-700 hover:to-orange-700 transition-all">
                        Enroll Beneficiaries
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {selectedTab === 'batches' && (
            <div className="space-y-4">
              {batches.map((batch) => (
                <div
                  key={batch.id}
                  className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl p-6 border-2 border-amber-200"
                >
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-xl font-bold text-gray-800">{batch.skillName}</h3>
                        <span
                          className={`px-3 py-1 text-xs font-semibold rounded-full ${
                            batch.status === 'ongoing'
                              ? 'bg-green-100 text-green-800'
                              : 'bg-blue-100 text-blue-800'
                          }`}
                        >
                          {batch.status}
                        </span>
                      </div>
                      <p className="text-gray-700 font-medium mb-3">{batch.batchName}</p>
                      <div className="grid grid-cols-2 gap-3 text-sm">
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4 text-gray-500" />
                          <span className="text-gray-700">{batch.startDate} to {batch.endDate}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Users className="w-4 h-4 text-gray-500" />
                          <span className="text-gray-700">
                            {batch.enrolled}/{batch.maxSeats} enrolled
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="text-right">
                        <p className="text-sm text-gray-600">Instructor</p>
                        <p className="font-semibold text-gray-800">{batch.instructor}</p>
                        <p className="text-xs text-gray-600">{batch.location}</p>
                      </div>
                      <button className="px-4 py-2 bg-amber-600 text-white rounded-lg font-medium hover:bg-amber-700 transition-colors">
                        Manage
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {selectedTab === 'leaderboard' && (
            <div className="space-y-4">
              <div className="bg-gradient-to-r from-amber-100 via-orange-100 to-rose-100 rounded-xl p-6 mb-6 border-2 border-amber-300">
                <h3 className="text-2xl font-bold text-gray-800 mb-2 flex items-center gap-2">
                  <Trophy className="w-8 h-8 text-amber-600" />
                  Top Performers
                </h3>
                <p className="text-gray-700">Recognizing excellence in skill development and mentorship</p>
              </div>

              {leaderboard.map((person, index) => (
                <div
                  key={index}
                  className={`flex items-center gap-6 p-6 rounded-xl shadow-lg transition-all hover:shadow-2xl ${
                    person.rank === 1
                      ? 'bg-gradient-to-r from-yellow-50 to-amber-50 border-4 border-yellow-400'
                      : person.rank === 2
                      ? 'bg-gradient-to-r from-gray-50 to-slate-50 border-4 border-gray-400'
                      : person.rank === 3
                      ? 'bg-gradient-to-r from-orange-50 to-red-50 border-4 border-orange-400'
                      : 'bg-white border-2 border-gray-200'
                  }`}
                >
                  <div className="flex items-center gap-4 flex-1">
                    <div
                      className={`w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold ${
                        person.rank === 1
                          ? 'bg-yellow-400 text-yellow-900'
                          : person.rank === 2
                          ? 'bg-gray-400 text-gray-900'
                          : person.rank === 3
                          ? 'bg-orange-500 text-white'
                          : 'bg-gray-200 text-gray-700'
                      }`}
                    >
                      {person.rank}
                    </div>
                    <div className="flex-1">
                      <h4 className="text-xl font-bold text-gray-800 mb-1">{person.name}</h4>
                      <div className="flex items-center gap-4 text-sm text-gray-700">
                        <span>{person.completedCourses} courses completed</span>
                        <span className="flex items-center gap-1">
                          <Award className="w-4 h-4" />
                          {person.certificates} certificates
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="text-right">
                      <p className="text-3xl font-bold text-gray-800">{person.score}%</p>
                      <p className="text-sm text-gray-600">Average Score</p>
                    </div>
                    <div>{getBadgeIcon(person.badge)}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
