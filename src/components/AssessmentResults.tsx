'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Assessment, AssessmentFormData } from '@/types';

interface AssessmentResultsProps {
  results: Assessment['calculatedResults'];
  assessmentData: AssessmentFormData;
  onStartOver: () => void;
}

const AssessmentResults = ({ results, assessmentData, onStartOver }: AssessmentResultsProps) => {
  const [showDetails, setShowDetails] = useState(false);

  const getRiskColor = (level: string) => {
    switch (level.toLowerCase()) {
      case 'low':
        return 'text-green-600 bg-green-100';
      case 'moderate':
      case 'low_moderate':
        return 'text-yellow-600 bg-yellow-100';
      case 'high':
        return 'text-red-600 bg-red-100';
      default:
        return 'text-gray-700 bg-gray-100';
    }
  };

  const getRiskIcon = (level: string) => {
    switch (level.toLowerCase()) {
      case 'low':
        return '✅';
      case 'moderate':
      case 'low_moderate':
        return '⚠️';
      case 'high':
        return '🚨';
      default:
        return 'ℹ️';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-poppins font-bold text-gray-900 mb-4">
            Your Health Assessment Results
          </h1>
          <p className="text-lg text-gray-700">
            Based on your responses, here's your personalized health analysis
          </p>
        </div>

        {/* BMI Display */}
        <div className="bg-white rounded-lg shadow-sm border p-6 mb-6">
          <div className="text-center">
            <h2 className="text-2xl font-poppins font-semibold text-gray-900 mb-2">
              Your BMI: {results.bmi?.toFixed(1)}
            </h2>
            <div className="text-sm text-gray-600">
              Height: {assessmentData.personalInfo?.height}cm | Weight: {assessmentData.personalInfo?.weight}kg
            </div>
          </div>
        </div>

        {/* Risk Assessments */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* Obesity Risk */}
          <div className="bg-white rounded-lg shadow-sm border p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-poppins font-semibold text-gray-900">
                Obesity Risk
              </h3>
              <span className="text-2xl">{getRiskIcon(results.obesityRisk?.level)}</span>
            </div>
            <div className={`inline-block px-3 py-1 rounded-full text-sm font-medium mb-3 ${getRiskColor(results.obesityRisk?.level)}`}>
              {results.obesityRisk?.level?.toUpperCase()}
            </div>
            <p className="text-gray-700 text-sm mb-4">
              Risk Score: {results.obesityRisk?.score}/100
            </p>
            <div className="space-y-2">
              {results.obesityRisk?.recommendations?.map((rec: string, index: number) => (
                <div key={index} className="flex items-start space-x-2">
                  <span className="text-red-600 mt-1">•</span>
                  <span className="text-sm text-gray-700">{rec}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Diabetes Risk */}
          <div className="bg-white rounded-lg shadow-sm border p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-poppins font-semibold text-gray-900">
                Diabetes Risk
              </h3>
              <span className="text-2xl">{getRiskIcon(results.diabetesRisk?.level)}</span>
            </div>
            <div className={`inline-block px-3 py-1 rounded-full text-sm font-medium mb-3 ${getRiskColor(results.diabetesRisk?.level)}`}>
              {results.diabetesRisk?.level?.toUpperCase()}
            </div>
            <p className="text-gray-600 text-sm mb-4">
              Risk Score: {results.diabetesRisk?.score}/100
            </p>
            <div className="space-y-2">
              {results.diabetesRisk?.recommendations?.map((rec: string, index: number) => (
                <div key={index} className="flex items-start space-x-2">
                  <span className="text-red-600 mt-1">•</span>
                  <span className="text-sm text-gray-700">{rec}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Overall Health Score */}
        <div className="bg-white rounded-lg shadow-sm border p-6 mb-8">
          <div className="text-center">
            <h3 className="text-xl font-poppins font-semibold text-gray-900 mb-4">
              Overall Health Score
            </h3>
            <div className="relative w-32 h-32 mx-auto mb-4">
              <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 36 36">
                <path
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none"
                  stroke="#E5E7EB"
                  strokeWidth="2"
                />
                <path
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none"
                  stroke={results.overallHealthScore >= 70 ? '#10B981' : results.overallHealthScore >= 40 ? '#F59E0B' : '#EF4444'}
                  strokeWidth="2"
                  strokeDasharray={`${results.overallHealthScore}, 100`}
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-2xl font-bold text-gray-900">
                  {results.overallHealthScore}
                </span>
              </div>
            </div>
            <p className="text-gray-700">
              {results.overallHealthScore >= 70
                ? 'Excellent! Keep up the good work.'
                : results.overallHealthScore >= 40
                ? 'Good progress. Some improvements needed.'
                : 'Attention needed. Consider professional consultation.'}
            </p>
          </div>
        </div>

        {/* General Recommendations */}
        <div className="bg-white rounded-lg shadow-sm border p-6 mb-8">
          <h3 className="text-xl font-poppins font-semibold text-gray-900 mb-4">
            Personalized Recommendations
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {results.recommendations?.map((rec: string, index: number) => (
              <div key={index} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
                <span className="text-red-600 font-bold text-lg">•</span>
                <span className="text-gray-700">{rec}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/diet-plan"
            className="bg-red-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-red-700 transition-colors text-center"
          >
            Get Personalized Diet Plan
          </Link>
          <Link
            href="/consultation"
            className="bg-white text-red-600 border-2 border-red-600 px-8 py-3 rounded-lg font-medium hover:bg-red-50 transition-colors text-center"
          >
            Book Doctor Consultation
          </Link>
          <button
            onClick={onStartOver}
            className="bg-gray-200 text-gray-700 px-8 py-3 rounded-lg font-medium hover:bg-gray-300 transition-colors"
          >
            Retake Assessment
          </button>
        </div>

        {/* Detailed Results Toggle */}
        <div className="text-center mt-8">
          <button
            onClick={() => setShowDetails(!showDetails)}
            className="text-red-600 hover:text-red-700 font-medium"
          >
            {showDetails ? 'Hide' : 'Show'} Detailed Analysis
          </button>
        </div>

        {/* Detailed Results */}
        {showDetails && (
          <div className="mt-8 bg-white rounded-lg shadow-sm border p-6">
            <h3 className="text-xl font-poppins font-semibold text-gray-900 mb-4">
              Detailed Analysis
            </h3>
            <div className="space-y-4">
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Assessment Data</h4>
                <pre className="bg-gray-50 p-4 rounded text-sm overflow-x-auto">
                  {JSON.stringify(assessmentData, null, 2)}
                </pre>
              </div>
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Calculated Results</h4>
                <pre className="bg-gray-50 p-4 rounded text-sm overflow-x-auto">
                  {JSON.stringify(results, null, 2)}
                </pre>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AssessmentResults;
