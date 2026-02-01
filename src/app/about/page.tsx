import Link from 'next/link';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <h1 className="text-4xl font-poppins font-bold text-gray-900 sm:text-5xl">
              About Our Mission
            </h1>
            <p className="mt-4 text-xl text-gray-600 max-w-3xl mx-auto">
              We&apos;re dedicated to transforming lives through evidence-based health solutions,
              combining medical expertise with cutting-edge technology.
            </p>
          </div>
        </div>
      </div>

      {/* Mission Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-poppins font-bold text-gray-900 mb-6">
              Our Mission
            </h2>
            <p className="text-gray-600 mb-6">
              To empower individuals with obesity and diabetes to take control of their health
              through personalized, science-backed solutions that are accessible, effective,
              and sustainable.
            </p>
            <p className="text-gray-600 mb-6">
              We believe that every person deserves access to high-quality healthcare,
              regardless of their location or background. Our platform bridges the gap
              between medical expertise and everyday wellness.
            </p>
            <Link
              href="/assessment"
              className="bg-red-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-red-700 transition-colors"
            >
              Start Your Journey
            </Link>
          </div>
          <div className="bg-white rounded-lg shadow-sm border p-8">
            <h3 className="text-xl font-poppins font-semibold text-gray-900 mb-4">
              Our Core Values
            </h3>
            <div className="space-y-4">
              <div className="flex items-start">
                <div className="w-2 h-2 bg-red-600 rounded-full mt-2 mr-3"></div>
                <div>
                  <h4 className="font-semibold text-gray-900">Evidence-Based</h4>
                  <p className="text-gray-600 text-sm">All our recommendations are backed by scientific research and medical guidelines.</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="w-2 h-2 bg-red-600 rounded-full mt-2 mr-3"></div>
                <div>
                  <h4 className="font-semibold text-gray-900">Personalized Care</h4>
                  <p className="text-gray-600 text-sm">Every solution is tailored to individual needs and health conditions.</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="w-2 h-2 bg-red-600 rounded-full mt-2 mr-3"></div>
                <div>
                  <h4 className="font-semibold text-gray-900">Accessibility</h4>
                  <p className="text-gray-600 text-sm">Making quality healthcare accessible to everyone, everywhere.</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="w-2 h-2 bg-red-600 rounded-full mt-2 mr-3"></div>
                <div>
                  <h4 className="font-semibold text-gray-900">Innovation</h4>
                  <p className="text-gray-600 text-sm">Leveraging technology to improve health outcomes and user experience.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Team Section */}
      <div className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-poppins font-bold text-gray-900">
              Meet Our Expert Team
            </h2>
            <p className="mt-4 text-gray-600">
              Our multidisciplinary team combines medical expertise with technological innovation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-32 h-32 bg-gray-200 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-4xl">👨‍⚕️</span>
              </div>
              <h3 className="text-xl font-poppins font-semibold text-gray-900">Dr. Sarah Wilson</h3>
              <p className="text-red-600 font-medium">Chief Medical Officer</p>
              <p className="text-gray-600 text-sm mt-2">
                Endocrinologist with 15+ years experience in diabetes management.
              </p>
            </div>

            <div className="text-center">
              <div className="w-32 h-32 bg-gray-200 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-4xl">👩‍🍳</span>
              </div>
              <h3 className="text-xl font-poppins font-semibold text-gray-900">Dr. Michael Chen</h3>
              <p className="text-red-600 font-medium">Nutrition Director</p>
              <p className="text-gray-600 text-sm mt-2">
                Registered dietitian specializing in metabolic health and weight management.
              </p>
            </div>

            <div className="text-center">
              <div className="w-32 h-32 bg-gray-200 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-4xl">👨‍💻</span>
              </div>
              <h3 className="text-xl font-poppins font-semibold text-gray-900">Alex Rodriguez</h3>
              <p className="text-red-600 font-medium">Chief Technology Officer</p>
              <p className="text-gray-600 text-sm mt-2">
                Health tech innovator with expertise in AI-driven healthcare solutions.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-red-600 rounded-lg p-8 text-white">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-poppins font-bold">
              Our Impact
            </h2>
            <p className="mt-2 text-red-100">
              Real results from real people
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold">10,000+</div>
              <div className="text-red-100">Lives Transformed</div>
            </div>
            <div>
              <div className="text-3xl font-bold">95%</div>
              <div className="text-red-100">Success Rate</div>
            </div>
            <div>
              <div className="text-3xl font-bold">50+</div>
              <div className="text-red-100">Expert Doctors</div>
            </div>
            <div>
              <div className="text-3xl font-bold">24/7</div>
              <div className="text-red-100">Support Available</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
