import Link from 'next/link';

const HowItWorks = () => {
  const steps = [
    {
      step: 1,
      title: 'Take Health Assessment',
      description: 'Answer a few simple questions about your health, lifestyle, and goals. Our AI analyzes your responses to understand your unique needs.',
      icon: '📋',
      color: 'bg-blue-500'
    },
    {
      step: 2,
      title: 'Get Personalized Plan',
      description: 'Receive a customized diet plan, exercise recommendations, and health insights tailored specifically to your obesity and diabetes risk factors.',
      icon: '🎯',
      color: 'bg-green-500'
    },
    {
      step: 3,
      title: 'Track Your Progress',
      description: 'Monitor your health improvements with our dashboard, track weight changes, blood sugar levels, and adherence to your personalized plan.',
      icon: '📊',
      color: 'bg-purple-500'
    }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-poppins font-bold text-gray-900 mb-4">
            How It Works
          </h2>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto">
            Transform your health in just 3 simple steps. Our AI-powered platform makes managing obesity and diabetes easy and effective.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              {/* Step Number */}
              <div className="absolute -top-4 -left-4 w-8 h-8 bg-red-600 text-white rounded-full flex items-center justify-center font-bold text-sm">
                {step.step}
              </div>

              {/* Card */}
              <div className="bg-white rounded-lg shadow-sm border p-8 pt-12 h-full">
                <div className={`w-16 h-16 ${step.color} rounded-full flex items-center justify-center mx-auto mb-6`}>
                  <span className="text-2xl">{step.icon}</span>
                </div>
                <h3 className="text-xl font-poppins font-semibold text-gray-900 mb-4 text-center">
                  {step.title}
                </h3>
                <p className="text-gray-700 text-center leading-relaxed">
                  {step.description}
                </p>
              </div>

              {/* Arrow for desktop */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                  <svg className="w-8 h-8 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Link
            href="/assessment"
            className="bg-red-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-red-700 transition-colors inline-block"
          >
            Start Your Health Assessment
          </Link>
          <p className="text-sm text-gray-500 mt-4">
            Takes only 5 minutes • Completely free • No commitment required
          </p>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
