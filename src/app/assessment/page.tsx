'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import AssessmentForm from '@/components/AssessmentForm';
import AssessmentResults from '@/components/AssessmentResults';
import { AssessmentFormData, AssessmentResultsProps } from '@/types';

export default function AssessmentPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [assessmentData, setAssessmentData] = useState<AssessmentFormData>({
    personalInfo: {
      age: '',
      gender: '',
      height: '',
      weight: '',
    },
      lifestyle: {
        smoking: '',
        alcohol: '',
        physicalActivity: '',
        dietType: '',
        sleepHours: '',
      },
    medicalHistory: {
      diabetes: '',
      hypertension: '',
      heartDisease: '',
      familyHistory: '',
      medications: '',
    },
    symptoms: {
      frequentUrination: '',
      excessiveThirst: '',
      unexplainedWeightLoss: '',
      increasedHunger: '',
      fatigue: '',
      slowHealing: '',
      blurredVision: '',
      tingling: '',
    },
    goals: {
      weightLoss: '',
      diabetesManagement: '',
      generalHealth: '',
    },
  });
  const [results, setResults] = useState<AssessmentResultsProps['results'] | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleAssessmentSubmit = async (data: AssessmentFormData) => {
    setIsLoading(true);
    try {
      const response = await fetch('http://localhost:5000/api/assessment', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        const result = await response.json();
        setResults(result);
        setCurrentStep(2); // Move to results step
      } else {
        console.error('Assessment submission failed');
      }
    } catch (error) {
      console.error('Error submitting assessment:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleStartOver = () => {
    setCurrentStep(0);
    setResults(null);
    setAssessmentData({
      personalInfo: {
        age: '',
        gender: '',
        height: '',
        weight: '',
      },
      lifestyle: {
        smoking: '',
        alcohol: '',
        physicalActivity: '',
        dietType: '',
        sleepHours: '',
      },
      medicalHistory: {
        diabetes: '',
        hypertension: '',
        heartDisease: '',
        familyHistory: '',
        medications: '',
      },
      symptoms: {
        frequentUrination: '',
        excessiveThirst: '',
        unexplainedWeightLoss: '',
        increasedHunger: '',
        fatigue: '',
        slowHealing: '',
        blurredVision: '',
        tingling: '',
      },
      goals: {
        weightLoss: '',
        diabetesManagement: '',
        generalHealth: '',
      },
    });
  };

  if (currentStep === 2 && results) {
    return (
      <AssessmentResults
        results={results}
        assessmentData={assessmentData}
        onStartOver={handleStartOver}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-poppins font-bold text-gray-900">
                Health Assessment
              </h1>
              <p className="text-gray-600 mt-1">
                Complete our comprehensive health assessment to get personalized recommendations
              </p>
            </div>
            <Link
              href="/"
              className="text-red-600 hover:text-red-700 font-medium"
            >
              ← Back to Home
            </Link>
          </div>

          {/* Progress Bar */}
          <div className="mt-8">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-medium text-gray-700">
                Step {currentStep + 1} of 2
              </span>
              <span className="text-sm text-gray-500">
                {Math.round(((currentStep + 1) / 2) * 100)}% Complete
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-red-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${((currentStep + 1) / 2) * 100}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {currentStep === 0 ? (
          <AssessmentForm
            assessmentData={assessmentData}
            setAssessmentData={setAssessmentData}
            onNext={() => setCurrentStep(1)}
          />
        ) : currentStep === 1 ? (
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <h2 className="text-xl font-poppins font-semibold text-gray-900 mb-4">
                Review Your Information
              </h2>

              {/* Summary of entered data */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">Personal Information</h3>
                  <div className="space-y-2 text-sm">
                    <p><span className="font-medium">Age:</span> {assessmentData.personalInfo.age}</p>
                    <p><span className="font-medium">Gender:</span> {assessmentData.personalInfo.gender}</p>
                    <p><span className="font-medium">Height:</span> {assessmentData.personalInfo.height} cm</p>
                    <p><span className="font-medium">Weight:</span> {assessmentData.personalInfo.weight} kg</p>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">Lifestyle</h3>
                  <div className="space-y-2 text-sm">
                    <p><span className="font-medium">Smoking:</span> {assessmentData.lifestyle.smoking}</p>
                    <p><span className="font-medium">Alcohol:</span> {assessmentData.lifestyle.alcohol}</p>
                    <p><span className="font-medium">Exercise:</span> {assessmentData.lifestyle.physicalActivity}</p>
                    <p><span className="font-medium">Diet:</span> {assessmentData.lifestyle.dietType}</p>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex space-x-4">
                <button
                  onClick={() => setCurrentStep(0)}
                  className="bg-gray-200 text-gray-700 px-6 py-2 rounded-lg font-medium hover:bg-gray-300 transition-colors"
                >
                  ← Back to Edit
                </button>
                <button
                  onClick={() => handleAssessmentSubmit(assessmentData)}
                  disabled={isLoading}
                  className="bg-red-600 text-white px-8 py-2 rounded-lg font-medium hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? 'Analyzing...' : 'Get My Results →'}
                </button>
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
