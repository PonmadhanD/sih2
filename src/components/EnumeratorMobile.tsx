import { useState } from 'react';
import { Camera, MapPin, Wifi, WifiOff, Send, FileText, AlertCircle } from 'lucide-react';

export default function EnumeratorMobile() {
  const [isOnline, setIsOnline] = useState(true);
  const [currentForm, setCurrentForm] = useState<string | null>(null);
  const [photosCaptured, setPhotosCaptured] = useState(0);
  const [locationCaptured, setLocationCaptured] = useState(false);

  const surveys = [
    { id: 'SRV001', title: 'Household Survey', responses: 45, pending: 12 },
    { id: 'SRV002', title: 'Livelihood Assessment', responses: 23, pending: 8 },
    { id: 'SRV003', title: 'Infrastructure Needs', responses: 34, pending: 5 },
  ];

  const alerts = [
    { id: 1, message: '12 surveys pending sync', type: 'warning' },
    { id: 2, message: 'New survey form available', type: 'info' },
  ];

  return (
    <div className="max-w-md mx-auto space-y-6">
      <div className="bg-gradient-to-r from-amber-600 via-orange-600 to-rose-600 rounded-2xl p-6 text-white shadow-2xl">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-bold">Field Survey</h1>
          <div className="flex items-center gap-2">
            {isOnline ? (
              <Wifi className="w-5 h-5 text-green-300" />
            ) : (
              <WifiOff className="w-5 h-5 text-red-300" />
            )}
            <span className="text-sm">{isOnline ? 'Online' : 'Offline'}</span>
          </div>
        </div>
        <p className="text-amber-100">Mobile data collection interface</p>
      </div>

      <div className="space-y-3">
        {alerts.map((alert) => (
          <div
            key={alert.id}
            className={`flex items-center gap-3 p-4 rounded-xl ${
              alert.type === 'warning' ? 'bg-amber-50 border-2 border-amber-300' : 'bg-blue-50 border-2 border-blue-300'
            }`}
          >
            <AlertCircle
              className={`w-5 h-5 ${alert.type === 'warning' ? 'text-amber-600' : 'text-blue-600'}`}
            />
            <p className="text-sm font-medium text-gray-800">{alert.message}</p>
          </div>
        ))}
      </div>

      {!currentForm ? (
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-gray-800">Available Surveys</h2>
          {surveys.map((survey) => (
            <div
              key={survey.id}
              onClick={() => setCurrentForm(survey.id)}
              className="bg-white rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all cursor-pointer border-l-4 border-amber-500"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-gray-800 mb-1">{survey.title}</h3>
                  <p className="text-sm text-gray-600">{survey.id}</p>
                </div>
                <FileText className="w-8 h-8 text-amber-600" />
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-gray-200">
                <div className="text-sm">
                  <span className="text-gray-600">Completed: </span>
                  <span className="font-bold text-green-600">{survey.responses}</span>
                </div>
                <div className="text-sm">
                  <span className="text-gray-600">Pending: </span>
                  <span className="font-bold text-amber-600">{survey.pending}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-2xl overflow-hidden">
          <div className="bg-gradient-to-r from-amber-500 to-orange-500 p-4 text-white">
            <h2 className="text-xl font-bold">Household Survey</h2>
          </div>

          <div className="p-6 space-y-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Respondent Name</label>
              <input
                type="text"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-amber-500 focus:outline-none"
                placeholder="Enter name"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Family Size</label>
              <input
                type="number"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-amber-500 focus:outline-none"
                placeholder="Number of members"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Primary Occupation</label>
              <select className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-amber-500 focus:outline-none">
                <option>Select occupation</option>
                <option>Agriculture</option>
                <option>Daily Wage Labor</option>
                <option>Small Business</option>
                <option>Service</option>
                <option>Other</option>
              </select>
            </div>

            <div className="space-y-3">
              <label className="block text-sm font-semibold text-gray-700">Capture Photos</label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setPhotosCaptured(photosCaptured + 1)}
                  className="flex flex-col items-center justify-center p-6 border-2 border-dashed border-gray-300 rounded-lg hover:border-amber-500 transition-all bg-gray-50"
                >
                  <Camera className="w-12 h-12 text-gray-400 mb-2" />
                  <span className="text-sm text-gray-600">Take Photo</span>
                </button>
                <div className="flex flex-col items-center justify-center p-6 bg-gradient-to-br from-amber-50 to-orange-50 rounded-lg border-2 border-amber-200">
                  <Camera className="w-12 h-12 text-amber-600 mb-2" />
                  <span className="text-sm font-semibold text-gray-800">{photosCaptured} captured</span>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <label className="block text-sm font-semibold text-gray-700">Geo-Location</label>
              <button
                onClick={() => setLocationCaptured(true)}
                className={`w-full flex items-center justify-center gap-3 p-4 rounded-lg transition-all ${
                  locationCaptured
                    ? 'bg-green-100 text-green-800 border-2 border-green-300'
                    : 'bg-blue-50 text-blue-800 border-2 border-blue-300 hover:bg-blue-100'
                }`}
              >
                <MapPin className="w-6 h-6" />
                <span className="font-semibold">
                  {locationCaptured ? 'Location Captured' : 'Capture Current Location'}
                </span>
              </button>
              {locationCaptured && (
                <p className="text-xs text-gray-600 text-center">
                  Lat: 26.8467, Lng: 80.9462 (Sample)
                </p>
              )}
            </div>
          </div>

          <div className="p-6 bg-gray-50 border-t border-gray-200 space-y-3">
            <button className="w-full bg-gradient-to-r from-amber-600 to-orange-600 text-white py-4 rounded-lg font-bold hover:from-amber-700 hover:to-orange-700 transition-all flex items-center justify-center gap-3 shadow-lg text-lg">
              <Send className="w-6 h-6" />
              Submit Survey
            </button>
            <button
              onClick={() => setCurrentForm(null)}
              className="w-full bg-white text-gray-700 py-3 rounded-lg font-medium border-2 border-gray-300 hover:bg-gray-50 transition-all"
            >
              Back to Surveys
            </button>
          </div>
        </div>
      )}

      <div className="bg-gradient-to-br from-amber-100 to-orange-100 rounded-xl p-6 border-2 border-amber-300">
        <h3 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
          <WifiOff className="w-5 h-5 text-amber-600" />
          Offline Mode
        </h3>
        <p className="text-sm text-gray-700 mb-3">
          Forms are saved locally and will sync automatically when online.
        </p>
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-gray-700">Pending Sync:</span>
          <span className="px-3 py-1 bg-amber-600 text-white rounded-full text-sm font-bold">12 forms</span>
        </div>
      </div>
    </div>
  );
}
