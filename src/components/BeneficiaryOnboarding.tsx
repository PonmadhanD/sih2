import { useState } from 'react';
import {
  User, CreditCard, Home, FileText, CheckCircle, ChevronRight,
  Upload, MapPin, TrendingUp, AlertCircle
} from 'lucide-react';

type Step = 1 | 2 | 3 | 4 | 5;

export default function BeneficiaryOnboarding() {
  const [currentStep, setCurrentStep] = useState<Step>(1);
  const [formData, setFormData] = useState({
    fullName: '',
    aadhar: '',
    dateOfBirth: '',
    gender: 'male',
    category: 'General',
    incomeBracket: '',
    education: '',
    occupation: '',
    familyMembers: '1',
    address: '',
    pinCode: '',
    district: '',
    state: '',
    phone: '',
    email: '',
  });
  const [eligibilityScore, setEligibilityScore] = useState(0);
  const [duplicateCheck, setDuplicateCheck] = useState(false);

  const steps = [
    { num: 1, title: 'Personal Details', icon: User },
    { num: 2, title: 'Identity & Category', icon: CreditCard },
    { num: 3, title: 'Address & Location', icon: Home },
    { num: 4, title: 'Documents Upload', icon: Upload },
    { num: 5, title: 'Review & Submit', icon: CheckCircle },
  ];

  const calculateEligibility = () => {
    let score = 50;
    if (['SC', 'ST', 'OBC'].includes(formData.category)) score += 20;
    if (parseInt(formData.familyMembers) > 4) score += 10;
    if (formData.incomeBracket === 'below-2lac') score += 20;
    setEligibilityScore(Math.min(score, 100));
  };

  const handleNext = () => {
    if (currentStep === 2) {
      calculateEligibility();
      setDuplicateCheck(false);
    }
    if (currentStep < 5) setCurrentStep((currentStep + 1) as Step);
  };

  const handlePrevious = () => {
    if (currentStep > 1) setCurrentStep((currentStep - 1) as Step);
  };

  const handleChange = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value });
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="bg-white rounded-2xl shadow-2xl overflow-hidden border-t-4 border-amber-600">
        <div className="bg-gradient-to-r from-amber-600 via-orange-600 to-rose-600 p-8 text-white relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <svg className="w-full h-full" viewBox="0 0 100 100">
              <pattern id="onboard-pattern" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
                <circle cx="10" cy="10" r="2" fill="currentColor" />
              </pattern>
              <rect width="100" height="100" fill="url(#onboard-pattern)" />
            </svg>
          </div>
          <div className="relative">
            <h1 className="text-3xl font-bold mb-2">Beneficiary Onboarding</h1>
            <p className="text-amber-100">Digital enrollment for government schemes</p>
          </div>
        </div>

        <div className="p-8">
          <div className="flex items-center justify-between mb-12 relative">
            <div className="absolute top-5 left-0 right-0 h-1 bg-gray-200">
              <div
                className="h-full bg-gradient-to-r from-amber-500 to-orange-500 transition-all duration-500"
                style={{ width: `${((currentStep - 1) / 4) * 100}%` }}
              ></div>
            </div>
            {steps.map((step) => (
              <div key={step.num} className="flex flex-col items-center relative z-10">
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center font-bold transition-all duration-300 ${
                    currentStep >= step.num
                      ? 'bg-gradient-to-br from-amber-500 to-orange-500 text-white shadow-lg scale-110'
                      : 'bg-gray-200 text-gray-500'
                  }`}
                >
                  {currentStep > step.num ? (
                    <CheckCircle className="w-6 h-6" />
                  ) : (
                    <step.icon className="w-6 h-6" />
                  )}
                </div>
                <p className="text-xs font-medium mt-2 text-center max-w-[80px] text-gray-700">
                  {step.title}
                </p>
              </div>
            ))}
          </div>

          <div className="min-h-[400px]">
            {currentStep === 1 && (
              <div className="space-y-6 animate-fadeIn">
                <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                  <User className="w-6 h-6 text-amber-600" />
                  Personal Details
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name</label>
                    <input
                      type="text"
                      value={formData.fullName}
                      onChange={(e) => handleChange('fullName', e.target.value)}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-amber-500 focus:outline-none"
                      placeholder="Enter full name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Date of Birth</label>
                    <input
                      type="date"
                      value={formData.dateOfBirth}
                      onChange={(e) => handleChange('dateOfBirth', e.target.value)}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-amber-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Gender</label>
                    <select
                      value={formData.gender}
                      onChange={(e) => handleChange('gender', e.target.value)}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-amber-500 focus:outline-none"
                    >
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Phone Number</label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => handleChange('phone', e.target.value)}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-amber-500 focus:outline-none"
                      placeholder="+91 XXXXX XXXXX"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Email (Optional)</label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-amber-500 focus:outline-none"
                      placeholder="email@example.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Family Members</label>
                    <input
                      type="number"
                      value={formData.familyMembers}
                      onChange={(e) => handleChange('familyMembers', e.target.value)}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-amber-500 focus:outline-none"
                      min="1"
                    />
                  </div>
                </div>
              </div>
            )}

            {currentStep === 2 && (
              <div className="space-y-6 animate-fadeIn">
                <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                  <CreditCard className="w-6 h-6 text-amber-600" />
                  Identity & Category
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Aadhar Number</label>
                    <input
                      type="text"
                      value={formData.aadhar}
                      onChange={(e) => handleChange('aadhar', e.target.value)}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-amber-500 focus:outline-none"
                      placeholder="XXXX XXXX XXXX"
                      maxLength={12}
                    />
                    {duplicateCheck && (
                      <p className="text-xs text-green-600 mt-1 flex items-center gap-1">
                        <CheckCircle className="w-3 h-3" />
                        No duplicates found
                      </p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Category</label>
                    <select
                      value={formData.category}
                      onChange={(e) => handleChange('category', e.target.value)}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-amber-500 focus:outline-none"
                    >
                      <option value="General">General</option>
                      <option value="OBC">OBC</option>
                      <option value="SC">SC</option>
                      <option value="ST">ST</option>
                      <option value="EWS">EWS</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Income Bracket</label>
                    <select
                      value={formData.incomeBracket}
                      onChange={(e) => handleChange('incomeBracket', e.target.value)}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-amber-500 focus:outline-none"
                    >
                      <option value="">Select income bracket</option>
                      <option value="below-2lac">Below ₹2 Lakhs</option>
                      <option value="2-5lac">₹2-5 Lakhs</option>
                      <option value="5-10lac">₹5-10 Lakhs</option>
                      <option value="above-10lac">Above ₹10 Lakhs</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Education Level</label>
                    <select
                      value={formData.education}
                      onChange={(e) => handleChange('education', e.target.value)}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-amber-500 focus:outline-none"
                    >
                      <option value="">Select education</option>
                      <option value="no-formal">No Formal Education</option>
                      <option value="primary">Primary</option>
                      <option value="secondary">Secondary</option>
                      <option value="higher-secondary">Higher Secondary</option>
                      <option value="graduate">Graduate</option>
                      <option value="postgraduate">Post Graduate</option>
                    </select>
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Occupation</label>
                    <input
                      type="text"
                      value={formData.occupation}
                      onChange={(e) => handleChange('occupation', e.target.value)}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-amber-500 focus:outline-none"
                      placeholder="Current occupation"
                    />
                  </div>
                </div>
                {eligibilityScore > 0 && (
                  <div className="mt-6 p-4 bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-300 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-semibold text-gray-800 flex items-center gap-2">
                          <TrendingUp className="w-5 h-5 text-green-600" />
                          Eligibility Score
                        </p>
                        <p className="text-sm text-gray-600 mt-1">Based on entered information</p>
                      </div>
                      <div className="text-4xl font-bold text-green-600">{eligibilityScore}%</div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {currentStep === 3 && (
              <div className="space-y-6 animate-fadeIn">
                <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                  <Home className="w-6 h-6 text-amber-600" />
                  Address & Location
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="md:col-span-2">
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Address</label>
                    <textarea
                      value={formData.address}
                      onChange={(e) => handleChange('address', e.target.value)}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-amber-500 focus:outline-none"
                      rows={3}
                      placeholder="House number, street, locality"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">PIN Code</label>
                    <input
                      type="text"
                      value={formData.pinCode}
                      onChange={(e) => handleChange('pinCode', e.target.value)}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-amber-500 focus:outline-none"
                      placeholder="XXXXXX"
                      maxLength={6}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">District</label>
                    <input
                      type="text"
                      value={formData.district}
                      onChange={(e) => handleChange('district', e.target.value)}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-amber-500 focus:outline-none"
                      placeholder="Enter district"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">State</label>
                    <input
                      type="text"
                      value={formData.state}
                      onChange={(e) => handleChange('state', e.target.value)}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-amber-500 focus:outline-none"
                      placeholder="Enter state"
                    />
                  </div>
                </div>
                <div className="mt-6 p-6 bg-blue-50 border-2 border-blue-200 rounded-lg">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
                    <div className="flex-1">
                      <p className="font-semibold text-gray-800 mb-2">Geo-Tagging Location</p>
                      <p className="text-sm text-gray-600 mb-3">
                        Capture current location for verification purposes
                      </p>
                      <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
                        Capture Location
                      </button>
                      <p className="text-xs text-gray-500 mt-2">Location: Not captured</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {currentStep === 4 && (
              <div className="space-y-6 animate-fadeIn">
                <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                  <Upload className="w-6 h-6 text-amber-600" />
                  Documents Upload
                </h2>
                <div className="space-y-4">
                  {[
                    { name: 'Aadhar Card', required: true },
                    { name: 'Income Certificate', required: true },
                    { name: 'Caste Certificate', required: false },
                    { name: 'Passport Photo', required: true },
                    { name: 'Bank Passbook', required: false },
                  ].map((doc, index) => (
                    <div key={index} className="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-amber-500 transition-colors">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <FileText className="w-6 h-6 text-gray-400" />
                          <div>
                            <p className="font-semibold text-gray-800">
                              {doc.name}
                              {doc.required && <span className="text-red-500 ml-1">*</span>}
                            </p>
                            <p className="text-sm text-gray-600">PDF, JPG, PNG (Max 5MB)</p>
                          </div>
                        </div>
                        <button className="bg-amber-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-amber-700 transition-colors">
                          Choose File
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {currentStep === 5 && (
              <div className="space-y-6 animate-fadeIn">
                <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                  <CheckCircle className="w-6 h-6 text-green-600" />
                  Review & Submit
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <h3 className="font-semibold text-gray-800 mb-3">Personal Information</h3>
                    <div className="space-y-2 text-sm">
                      <p><span className="text-gray-600">Name:</span> <span className="font-medium">{formData.fullName || 'Not provided'}</span></p>
                      <p><span className="text-gray-600">DOB:</span> <span className="font-medium">{formData.dateOfBirth || 'Not provided'}</span></p>
                      <p><span className="text-gray-600">Gender:</span> <span className="font-medium capitalize">{formData.gender}</span></p>
                      <p><span className="text-gray-600">Phone:</span> <span className="font-medium">{formData.phone || 'Not provided'}</span></p>
                    </div>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <h3 className="font-semibold text-gray-800 mb-3">Identity & Category</h3>
                    <div className="space-y-2 text-sm">
                      <p><span className="text-gray-600">Aadhar:</span> <span className="font-medium">{formData.aadhar || 'Not provided'}</span></p>
                      <p><span className="text-gray-600">Category:</span> <span className="font-medium">{formData.category}</span></p>
                      <p><span className="text-gray-600">Income:</span> <span className="font-medium">{formData.incomeBracket || 'Not provided'}</span></p>
                      <p><span className="text-gray-600">Education:</span> <span className="font-medium">{formData.education || 'Not provided'}</span></p>
                    </div>
                  </div>
                  <div className="md:col-span-2 p-4 bg-gray-50 rounded-lg">
                    <h3 className="font-semibold text-gray-800 mb-3">Address</h3>
                    <p className="text-sm">{formData.address || 'Not provided'}, {formData.district}, {formData.state} - {formData.pinCode}</p>
                  </div>
                </div>
                {eligibilityScore > 0 && (
                  <div className="p-6 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-lg">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-2xl font-bold mb-1">Eligibility Score: {eligibilityScore}%</p>
                        <p className="text-green-100">
                          {eligibilityScore >= 70 ? 'Highly eligible for scheme benefits' :
                           eligibilityScore >= 50 ? 'Eligible for scheme benefits' :
                           'May be eligible for certain schemes'}
                        </p>
                      </div>
                      <TrendingUp className="w-12 h-12" />
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-200">
            <button
              onClick={handlePrevious}
              disabled={currentStep === 1}
              className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              Previous
            </button>
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <span>Step {currentStep} of 5</span>
            </div>
            {currentStep < 5 ? (
              <button
                onClick={handleNext}
                className="px-6 py-3 bg-gradient-to-r from-amber-600 to-orange-600 text-white rounded-lg font-medium hover:from-amber-700 hover:to-orange-700 transition-all flex items-center gap-2 shadow-lg"
              >
                Next
                <ChevronRight className="w-5 h-5" />
              </button>
            ) : (
              <button className="px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-lg font-medium hover:from-green-700 hover:to-emerald-700 transition-all flex items-center gap-2 shadow-lg">
                Submit Application
                <CheckCircle className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
