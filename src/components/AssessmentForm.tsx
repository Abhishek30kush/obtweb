'use client';

import { useState } from 'react';
import { AssessmentFormData } from '@/types';

interface AssessmentFormProps {
  assessmentData: AssessmentFormData;
  setAssessmentData: (data: AssessmentFormData) => void;
  onNext: () => void;
}

const AssessmentForm = ({ assessmentData, setAssessmentData, onNext }: AssessmentFormProps) => {
  const [currentSection, setCurrentSection] = useState(0);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const sections = [
    { id: 'personal', title: 'Personal Information', icon: '👤' },
    { id: 'lifestyle', title: 'Lifestyle & Habits', icon: '🏃‍♂️' },
    { id: 'medical', title: 'Medical History', icon: '🏥' },
    { id: 'symptoms', title: 'Current Symptoms', icon: '🤒' },
  ];

  const validateSection = (sectionIndex: number): boolean => {
    const newErrors: Record<string, string> = {};

    if (sectionIndex === 0) {
      // Personal Info validation
      if (!assessmentData.personalInfo.age) newErrors.age = 'Age is required';
      if (!assessmentData.personalInfo.gender) newErrors.gender = 'Gender is required';
      if (!assessmentData.personalInfo.height) newErrors.height = 'Height is required';
      if (!assessmentData.personalInfo.weight) newErrors.weight = 'Weight is required';
    } else if (sectionIndex === 1) {
      // Lifestyle validation
      if (!assessmentData.lifestyle.smoking) newErrors.smoking = 'Please select an option';
      if (!assessmentData.lifestyle.alcohol) newErrors.alcohol = 'Please select an option';
      if (!assessmentData.lifestyle.exerciseFrequency) newErrors.exerciseFrequency = 'Please select an option';
      if (!assessmentData.lifestyle.dietType) newErrors.dietType = 'Please select an option';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateSection(currentSection)) {
      if (currentSection < sections.length - 1) {
        setCurrentSection(currentSection + 1);
      } else {
        onNext();
      }
    }
  };

  const handlePrev = () => {
    if (currentSection > 0) {
      setCurrentSection(currentSection - 1);
    }
  };

  const updateField = (section: keyof AssessmentFormData, field: string, value: string | number | boolean) => {
    setAssessmentData({
      ...assessmentData,
      [section]: {
        ...assessmentData[section],
        [field]: value,
      },
    });
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors({ ...errors, [field]: '' });
    }
  };

  const renderPersonalInfo = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Age <span className="text-red-500">*</span>
          </label>
          <input
            type="number"
            min="1"
            max="120"
            value={assessmentData.personalInfo.age}
            onChange={(e) => updateField('personalInfo', 'age', e.target.value)}
            className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 text-gray-900 ${
              errors.age ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="Enter your age"
          />
          {errors.age && <p className="text-red-500 text-sm mt-1">{errors.age}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Gender <span className="text-red-500">*</span>
          </label>
          <select
            value={assessmentData.personalInfo.gender}
            onChange={(e) => updateField('personalInfo', 'gender', e.target.value)}
            className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 text-gray-900 ${
              errors.gender ? 'border-red-500' : 'border-gray-300'
            }`}
          >
            <option value="">Select gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
            <option value="prefer-not-to-say">Prefer not to say</option>
          </select>
          {errors.gender && <p className="text-red-500 text-sm mt-1">{errors.gender}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Height (cm) <span className="text-red-500">*</span>
          </label>
          <input
            type="number"
            min="50"
            max="250"
            value={assessmentData.personalInfo.height}
            onChange={(e) => updateField('personalInfo', 'height', e.target.value)}
            className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 text-gray-900 ${
              errors.height ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="Enter height in cm"
          />
          {errors.height && <p className="text-red-500 text-sm mt-1">{errors.height}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Weight (kg) <span className="text-red-500">*</span>
          </label>
          <input
            type="number"
            min="20"
            max="300"
            value={assessmentData.personalInfo.weight}
            onChange={(e) => updateField('personalInfo', 'weight', e.target.value)}
            className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 text-gray-900 ${
              errors.weight ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="Enter weight in kg"
          />
          {errors.weight && <p className="text-red-500 text-sm mt-1">{errors.weight}</p>}
        </div>
      </div>
    </div>
  );

  const renderLifestyle = () => (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-3">
          Do you smoke? <span className="text-red-500">*</span>
        </label>
        <div className="space-y-2">
          {['Never', 'Occasionally', 'Regularly', 'Trying to quit'].map((option) => (
            <label key={option} className="flex items-center">
              <input
                type="radio"
                name="smoking"
                value={option.toLowerCase().replace(' ', '-')}
                checked={assessmentData.lifestyle.smoking === option.toLowerCase().replace(' ', '-')}
                onChange={(e) => updateField('lifestyle', 'smoking', e.target.value)}
                className="text-red-600 focus:ring-red-500"
              />
              <span className="ml-2 text-gray-700">{option}</span>
            </label>
          ))}
        </div>
        {errors.smoking && <p className="text-red-500 text-sm mt-1">{errors.smoking}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-3">
          How often do you consume alcohol? <span className="text-red-500">*</span>
        </label>
        <div className="space-y-2">
          {['Never', 'Occasionally', 'Weekly', 'Daily'].map((option) => (
            <label key={option} className="flex items-center">
              <input
                type="radio"
                name="alcohol"
                value={option.toLowerCase()}
                checked={assessmentData.lifestyle.alcohol === option.toLowerCase()}
                onChange={(e) => updateField('lifestyle', 'alcohol', e.target.value)}
                className="text-red-600 focus:ring-red-500"
              />
              <span className="ml-2 text-gray-700">{option}</span>
            </label>
          ))}
        </div>
        {errors.alcohol && <p className="text-red-500 text-sm mt-1">{errors.alcohol}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-3">
          How often do you exercise? <span className="text-red-500">*</span>
        </label>
        <div className="space-y-2">
          {['Never', 'Rarely', '1-2 times per week', '3-4 times per week', 'Daily'].map((option) => (
            <label key={option} className="flex items-center">
              <input
                type="radio"
                name="exerciseFrequency"
                value={option.toLowerCase().replace(' ', '-')}
                checked={assessmentData.lifestyle.exerciseFrequency === option.toLowerCase().replace(' ', '-')}
                onChange={(e) => updateField('lifestyle', 'exerciseFrequency', e.target.value)}
                className="text-red-600 focus:ring-red-500"
              />
              <span className="ml-2 text-gray-700">{option}</span>
            </label>
          ))}
        </div>
        {errors.exerciseFrequency && <p className="text-red-500 text-sm mt-1">{errors.exerciseFrequency}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-3">
          What type of diet do you follow? <span className="text-red-500">*</span>
        </label>
        <div className="space-y-2">
          {['Vegetarian', 'Vegan', 'Mixed (meat & vegetables)', 'High-protein', 'Low-carb', 'Other'].map((option) => (
            <label key={option} className="flex items-center">
              <input
                type="radio"
                name="dietType"
                value={option.toLowerCase().replace(/[\s&()]/g, '-').replace('--', '-')}
                checked={assessmentData.lifestyle.dietType === option.toLowerCase().replace(/[\s&()]/g, '-').replace('--', '-')}
                onChange={(e) => updateField('lifestyle', 'dietType', e.target.value)}
                className="text-red-600 focus:ring-red-500"
              />
              <span className="ml-2 text-gray-700">{option}</span>
            </label>
          ))}
        </div>
        {errors.dietType && <p className="text-red-500 text-sm mt-1">{errors.dietType}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          How many hours of sleep do you get per night?
        </label>
        <select
          value={assessmentData.lifestyle.sleepHours}
          onChange={(e) => updateField('lifestyle', 'sleepHours', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 text-gray-900"
        >
          <option value="">Select sleep hours</option>
          <option value="less-than-5">Less than 5 hours</option>
          <option value="5-6">5-6 hours</option>
          <option value="7-8">7-8 hours</option>
          <option value="9-plus">9+ hours</option>
        </select>
      </div>
    </div>
  );

  const renderMedicalHistory = () => (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-3">
          Have you been diagnosed with diabetes?
        </label>
        <div className="space-y-2">
          {['No', 'Type 1', 'Type 2', 'Pre-diabetes', 'Gestational'].map((option) => (
            <label key={option} className="flex items-center">
              <input
                type="radio"
                name="diabetes"
                value={option.toLowerCase().replace(' ', '-')}
                checked={assessmentData.medicalHistory.diabetes === option.toLowerCase().replace(' ', '-')}
                onChange={(e) => updateField('medicalHistory', 'diabetes', e.target.value)}
                className="text-red-600 focus:ring-red-500"
              />
              <span className="ml-2 text-gray-700">{option}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-3">
          Do you have high blood pressure (hypertension)?
        </label>
        <div className="space-y-2">
          {['No', 'Yes, controlled', 'Yes, uncontrolled'].map((option) => (
            <label key={option} className="flex items-center">
              <input
                type="radio"
                name="hypertension"
                value={option.toLowerCase().replace(', ', '-').replace(' ', '-')}
                checked={assessmentData.medicalHistory.hypertension === option.toLowerCase().replace(', ', '-').replace(' ', '-')}
                onChange={(e) => updateField('medicalHistory', 'hypertension', e.target.value)}
                className="text-red-600 focus:ring-red-500"
              />
              <span className="ml-2 text-gray-700">{option}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-3">
          Do you have heart disease?
        </label>
        <div className="space-y-2">
          {['No', 'Yes, coronary artery disease', 'Yes, heart failure', 'Yes, other'].map((option) => (
            <label key={option} className="flex items-center">
              <input
                type="radio"
                name="heartDisease"
                value={option.toLowerCase().replace(', ', '-').replace(' ', '-')}
                checked={assessmentData.medicalHistory.heartDisease === option.toLowerCase().replace(', ', '-').replace(' ', '-')}
                onChange={(e) => updateField('medicalHistory', 'heartDisease', e.target.value)}
                className="text-red-600 focus:ring-red-500"
              />
              <span className="ml-2 text-gray-700">{option}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-3">
          Does anyone in your immediate family have diabetes?
        </label>
        <div className="space-y-2">
          {['No', 'Yes, parent', 'Yes, sibling', 'Yes, both parents', 'Yes, multiple family members'].map((option) => (
            <label key={option} className="flex items-center">
              <input
                type="radio"
                name="familyHistory"
                value={option.toLowerCase().replace(', ', '-').replace(' ', '-')}
                checked={assessmentData.medicalHistory.familyHistory === option.toLowerCase().replace(', ', '-').replace(' ', '-')}
                onChange={(e) => updateField('medicalHistory', 'familyHistory', e.target.value)}
                className="text-red-600 focus:ring-red-500"
              />
              <span className="ml-2 text-gray-700">{option}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Are you currently taking any medications? (Optional)
        </label>
        <textarea
          value={assessmentData.medicalHistory.medications}
          onChange={(e) => updateField('medicalHistory', 'medications', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 text-gray-900"
          rows={3}
          placeholder="List any medications you're currently taking..."
        />
      </div>
    </div>
  );

  const renderSymptoms = () => (
    <div className="space-y-6">
      <p className="text-gray-700 text-sm">
        Please indicate how often you've experienced these symptoms in the past month:
      </p>

      {[
        { key: 'frequentUrination', label: 'Frequent urination' },
        { key: 'excessiveThirst', label: 'Excessive thirst' },
        { key: 'unexplainedWeightLoss', label: 'Unexplained weight loss' },
        { key: 'increasedHunger', label: 'Increased hunger' },
        { key: 'fatigue', label: 'Fatigue or tiredness' },
        { key: 'slowHealing', label: 'Slow healing of wounds' },
        { key: 'blurredVision', label: 'Blurred vision' },
        { key: 'tingling', label: 'Tingling or numbness in hands/feet' },
      ].map((symptom) => (
        <div key={symptom.key}>
          <label className="block text-sm font-medium text-gray-700 mb-3">
            {symptom.label}
          </label>
          <div className="space-y-2">
            {['Never', 'Rarely', 'Sometimes', 'Often', 'Always'].map((option) => (
              <label key={option} className="flex items-center">
                <input
                  type="radio"
                  name={symptom.key}
                  value={option.toLowerCase()}
                  checked={assessmentData.symptoms[symptom.key as keyof typeof assessmentData.symptoms] === option.toLowerCase()}
                  onChange={(e) => updateField('symptoms', symptom.key, e.target.value)}
                  className="text-red-600 focus:ring-red-500"
                />
                <span className="ml-2 text-gray-700">{option}</span>
              </label>
            ))}
          </div>
        </div>
      ))}
    </div>
  );

  const renderCurrentSection = () => {
    switch (currentSection) {
      case 0:
        return renderPersonalInfo();
      case 1:
        return renderLifestyle();
      case 2:
        return renderMedicalHistory();
      case 3:
        return renderSymptoms();
      default:
        return renderPersonalInfo();
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Section Navigation */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          {sections.map((section, index) => (
            <div key={section.id} className="flex items-center">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium ${
                  index <= currentSection
                    ? 'bg-red-600 text-white'
                    : 'bg-gray-200 text-gray-600'
                }`}
              >
                {index < currentSection ? '✓' : index + 1}
              </div>
              <div className="ml-3 hidden sm:block">
                <div className={`text-sm font-medium ${
                  index <= currentSection ? 'text-red-600' : 'text-gray-600'
                }`}>
                  {section.title}
                </div>
              </div>
              {index < sections.length - 1 && (
                <div className={`w-12 h-0.5 mx-4 ${
                  index < currentSection ? 'bg-red-600' : 'bg-gray-200'
                }`} />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Current Section Content */}
      <div className="bg-white rounded-lg shadow-sm border p-6 mb-8">
        <div className="flex items-center mb-6">
          <span className="text-2xl mr-3">{sections[currentSection].icon}</span>
          <h2 className="text-xl font-poppins font-semibold text-gray-900">
            {sections[currentSection].title}
          </h2>
        </div>

        {renderCurrentSection()}
      </div>

      {/* Navigation Buttons */}
      <div className="flex justify-between">
        <button
          onClick={handlePrev}
          disabled={currentSection === 0}
          className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg font-medium hover:bg-gray-300 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          ← Previous
        </button>

        <button
          onClick={handleNext}
          className="px-6 py-3 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition-colors"
        >
          {currentSection === sections.length - 1 ? 'Complete Assessment' : 'Next →'}
        </button>
      </div>
    </div>
  );
};

export default AssessmentForm;
