import Link from 'next/link';

export default function ServicesPage() {
  const services = [
    {
      id: 'assessment',
      title: 'Health Assessment',
      description: 'Comprehensive health evaluation using AI-powered analysis to assess your obesity and diabetes risk factors.',
      features: [
        'BMI calculation and analysis',
        'Diabetes risk assessment',
        'Personalized health insights',
        'Progress tracking dashboard'
      ],
      price: 'Free',
      icon: '📊',
      popular: false
    },
    {
      id: 'diet-plan',
      title: 'Personalized Diet Plans',
      description: 'AI-generated meal plans tailored to your specific health needs, preferences, and lifestyle.',
      features: [
        'Customized meal recommendations',
        'Macro and calorie tracking',
        'Weekly meal planning',
        'Recipe suggestions and alternatives'
      ],
      price: '₹999/month',
      icon: '🥗',
      popular: true
    },
    {
      id: 'consultation',
      title: 'Doctor Consultation',
      description: 'Connect with certified healthcare professionals for personalized medical advice and treatment guidance.',
      features: [
        'Video consultations',
        'Expert medical advice',
        'Treatment plan recommendations',
        'Follow-up care coordination'
      ],
      price: '₹1999/session',
      icon: '👨‍⚕️',
      popular: false
    },
    {
      id: 'monitoring',
      title: 'Health Monitoring',
      description: 'Continuous health tracking with smart devices and regular progress reports.',
      features: [
        'Weight and BMI tracking',
        'Blood sugar monitoring',
        'Activity level assessment',
        'Monthly progress reports'
      ],
      price: '₹499/month',
      icon: '📱',
      popular: false
    },
    {
      id: 'products',
      title: 'Health Products',
      description: 'Premium health supplements, diabetic-friendly foods, and wellness products delivered to your door.',
      features: [
        'Curated product selection',
        'Free shipping on orders over ₹999',
        'Expert product recommendations',
        'Money-back guarantee'
      ],
      price: 'Varies',
      icon: '🛒',
      popular: false
    },
    {
      id: 'coaching',
      title: 'Personal Coaching',
      description: 'One-on-one coaching with certified health coaches to support your wellness journey.',
      features: [
        'Weekly coaching sessions',
        'Goal setting and tracking',
        'Motivational support',
        'Accountability partnership'
      ],
      price: '₹2999/month',
      icon: '🎯',
      popular: false
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <h1 className="text-4xl font-poppins font-bold text-gray-900 sm:text-5xl">
              Our Services
            </h1>
            <p className="mt-4 text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive healthcare solutions designed to support your journey toward better health
              and wellness. From assessment to ongoing support, we've got you covered.
            </p>
          </div>
        </div>
      </div>

      {/* Services Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div
              key={service.id}
              className={`bg-white rounded-lg shadow-sm border p-8 hover:shadow-md transition-shadow ${
                service.popular ? 'ring-2 ring-red-500 relative' : ''
              }`}
            >
              {service.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="text-center mb-6">
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-poppins font-bold text-gray-900 mb-2">
                  {service.title}
                </h3>
                <p className="text-gray-600 text-sm">
                  {service.description}
                </p>
              </div>

              <div className="mb-6">
                <ul className="space-y-2">
                  {service.features.map((feature, index) => (
                    <li key={index} className="flex items-center text-sm text-gray-600">
                      <svg className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900 mb-4">
                  {service.price}
                </div>
                <Link
                  href={
                    service.id === 'assessment' ? '/assessment' :
                    service.id === 'products' ? '/shop' :
                    service.id === 'consultation' ? '/contact' :
                    '/contact'
                  }
                  className={`w-full inline-block text-center px-6 py-3 rounded-lg font-medium transition-colors ${
                    service.popular
                      ? 'bg-red-600 text-white hover:bg-red-700'
                      : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                  }`}
                >
                  {service.id === 'assessment' ? 'Start Assessment' :
                   service.id === 'products' ? 'Shop Now' :
                   'Learn More'}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* How It Works */}
      <div className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-poppins font-bold text-gray-900">
              How Our Services Work
            </h2>
            <p className="mt-4 text-gray-600">
              Simple steps to transform your health journey
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">1️⃣</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Assess</h3>
              <p className="text-gray-600 text-sm">
                Take our comprehensive health assessment to understand your current health status.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">2️⃣</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Personalize</h3>
              <p className="text-gray-600 text-sm">
                Receive personalized recommendations based on your unique health profile.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">3️⃣</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Implement</h3>
              <p className="text-gray-600 text-sm">
                Follow your customized plan with our tools and support system.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">4️⃣</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Monitor</h3>
              <p className="text-gray-600 text-sm">
                Track your progress and adjust your plan with ongoing support from our experts.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Testimonials */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-poppins font-bold text-gray-900">
            What Our Users Say
          </h2>
          <p className="mt-4 text-gray-600">
            Real stories from people who've transformed their health with our services
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white rounded-lg shadow-sm border p-6">
            <div className="flex items-center mb-4">
              <div className="text-2xl mr-3">⭐⭐⭐⭐⭐</div>
              <span className="text-sm text-gray-600">Sarah M.</span>
            </div>
            <p className="text-gray-600 text-sm mb-4">
              "The personalized diet plan completely changed my approach to managing diabetes.
              I&apos;ve lost 15kg and my blood sugar levels are finally stable."
            </p>
            <div className="text-xs text-gray-500">Used: Diet Plans, Health Monitoring</div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border p-6">
            <div className="flex items-center mb-4">
              <div className="text-2xl mr-3">⭐⭐⭐⭐⭐</div>
              <span className="text-sm text-gray-600">Rajesh K.</span>
            </div>
            <p className="text-gray-600 text-sm mb-4">
              "The doctor consultations gave me the confidence to manage my weight.
              The coaching sessions kept me motivated throughout my journey."
            </p>
            <div className="text-xs text-gray-500">Used: Consultations, Personal Coaching</div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border p-6">
            <div className="flex items-center mb-4">
              <div className="text-2xl mr-3">⭐⭐⭐⭐⭐</div>
              <span className="text-sm text-gray-600">Priya S.</span>
            </div>
            <p className="text-gray-600 text-sm mb-4">
              "The health products and supplements recommended by the platform have been
              a game-changer for my energy levels and overall well-being."
            </p>
            <div className="text-xs text-gray-500">Used: Health Products, Assessment</div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-red-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <h2 className="text-3xl font-poppins font-bold text-white mb-4">
              Ready to Transform Your Health?
            </h2>
            <p className="text-red-100 mb-8 max-w-2xl mx-auto">
              Start your journey today with our comprehensive health assessment.
              It's free and takes just 10 minutes to complete.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/assessment"
                className="bg-white text-red-600 px-8 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors"
              >
                Start Free Assessment
              </Link>
              <Link
                href="/contact"
                className="border-2 border-white text-white px-8 py-3 rounded-lg font-medium hover:bg-white hover:text-red-600 transition-colors"
              >
                Schedule Consultation
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
