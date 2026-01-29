'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { User, Assessment } from '@/types';

export default function DashboardPage() {
  const [user, setUser] = useState<User | null>(null);
  const [assessments, setAssessments] = useState<Assessment[]>([]);
  const [dietPlans, setDietPlans] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');

    if (!token || !userData) {
      router.push('/login');
      return;
    }

    setUser(JSON.parse(userData));
    fetchDashboardData(token);
  }, [router]);

  const fetchDashboardData = async (token: string) => {
    try {
      const [assessmentsRes, dietPlansRes] = await Promise.all([
        fetch('http://localhost:5000/api/assessment/user', {
          headers: { Authorization: `Bearer ${token}` },
        }),
        fetch('http://localhost:5000/api/diet-plans/user', {
          headers: { Authorization: `Bearer ${token}` },
        }),
      ]);

      if (assessmentsRes.ok) {
        const assessmentsData = await assessmentsRes.json();
        setAssessments(assessmentsData);
      }

      if (dietPlansRes.ok) {
        const dietPlansData = await dietPlansRes.json();
        setDietPlans(dietPlansData);
      }
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    router.push('/');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  const latestAssessment = assessments[0];
  const activeDietPlan = dietPlans.find(plan => plan.status === 'active');

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-poppins font-bold text-gray-900">
                Welcome back, {user.name}!
              </h1>
              <p className="text-gray-600 mt-1">
                Here's your health journey overview
              </p>
            </div>
            <button
              onClick={handleLogout}
              className="bg-red-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-red-700 transition-colors"
            >
              Logout
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Health Overview */}
          <div className="lg:col-span-2 space-y-8">
            {/* Health Score Card */}
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <h2 className="text-xl font-poppins font-semibold text-gray-900 mb-4">
                Health Overview
              </h2>
              {latestAssessment ? (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-red-600">
                      {latestAssessment.calculatedResults.bmi.toFixed(1)}
                    </div>
                    <div className="text-sm text-gray-600">BMI</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-blue-600">
                      {latestAssessment.calculatedResults.obesityRisk.score}%
                    </div>
                    <div className="text-sm text-gray-600">Obesity Risk</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-green-600">
                      {latestAssessment.calculatedResults.diabetesRisk.score}%
                    </div>
                    <div className="text-sm text-gray-600">Diabetes Risk</div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-8">
                  <p className="text-gray-600 mb-4">No assessment completed yet</p>
                  <Link
                    href="/assessment"
                    className="bg-red-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-red-700 transition-colors"
                  >
                    Take Assessment
                  </Link>
                </div>
              )}
            </div>

            {/* Diet Plan Card */}
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <h2 className="text-xl font-poppins font-semibold text-gray-900 mb-4">
                Your Diet Plan
              </h2>
              {activeDietPlan ? (
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-semibold text-gray-900">{activeDietPlan.name}</h3>
                    <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-medium">
                      Active
                    </span>
                  </div>
                  <p className="text-gray-600 mb-4">{activeDietPlan.description}</p>
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div>
                      <div className="text-lg font-semibold text-red-600">
                        {activeDietPlan.dailyCalorieTarget}
                      </div>
                      <div className="text-xs text-gray-600">Daily Calories</div>
                    </div>
                    <div>
                      <div className="text-lg font-semibold text-blue-600">
                        {activeDietPlan.duration}
                      </div>
                      <div className="text-xs text-gray-600">Days</div>
                    </div>
                    <div>
                      <div className="text-lg font-semibold text-green-600">
                        {activeDietPlan.progress?.currentDay || 0}
                      </div>
                      <div className="text-xs text-gray-600">Current Day</div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-8">
                  <p className="text-gray-600 mb-4">No active diet plan</p>
                  <Link
                    href="/assessment"
                    className="bg-red-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-red-700 transition-colors"
                  >
                    Get Personalized Plan
                  </Link>
                </div>
              )}
            </div>
          </div>

          {/* Right Column - Quick Actions */}
          <div className="space-y-6">
            {/* Quick Actions Card */}
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <h2 className="text-xl font-poppins font-semibold text-gray-900 mb-4">
                Quick Actions
              </h2>
              <div className="space-y-3">
                <Link
                  href="/assessment"
                  className="block w-full bg-red-600 text-white text-center px-4 py-3 rounded-lg font-medium hover:bg-red-700 transition-colors"
                >
                  Take New Assessment
                </Link>
                <Link
                  href="/shop"
                  className="block w-full bg-blue-600 text-white text-center px-4 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
                >
                  Shop Products
                </Link>
                <Link
                  href="/consultation"
                  className="block w-full bg-green-600 text-white text-center px-4 py-3 rounded-lg font-medium hover:bg-green-700 transition-colors"
                >
                  Book Consultation
                </Link>
                <Link
                  href="/blog"
                  className="block w-full bg-gray-600 text-white text-center px-4 py-3 rounded-lg font-medium hover:bg-gray-700 transition-colors"
                >
                  Read Health Blog
                </Link>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <h2 className="text-xl font-poppins font-semibold text-gray-900 mb-4">
                Recent Activity
              </h2>
              <div className="space-y-3">
                {assessments.slice(0, 3).map((assessment, index) => (
                  <div key={assessment._id} className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-red-600 rounded-full"></div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900">
                        Health Assessment {index + 1}
                      </p>
                      <p className="text-xs text-gray-600">
                        {new Date(assessment.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                ))}
                {assessments.length === 0 && (
                  <p className="text-gray-600 text-sm">No recent activity</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
