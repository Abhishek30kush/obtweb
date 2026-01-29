import Link from 'next/link';

const Services = () => {
  const services = [
    {
      title: 'Obesity Management',
      description: 'Comprehensive weight loss programs with personalized diet plans, exercise recommendations, and medical supervision.',
      icon: '⚖️',
      features: ['BMI Assessment', 'Custom Diet Plans', 'Progress Tracking', 'Doctor Consultations'],
      color: 'bg-blue-500',
      href: '/services/obesity'
    },
    {
      title: 'Diabetes Care',
      description: 'Advanced diabetes management with blood sugar monitoring, insulin guidance, and lifestyle optimization.',
      icon: '💉',
      features: ['Glucose Monitoring', 'Insulin Management', 'Diet Control', 'Emergency Support'],
      color: 'bg-green-500',
      href: '/services/diabetes'
    },
    {
      title: 'Health Assessment',
      description: 'AI-powered risk assessment for obesity and diabetes with personalized health recommendations.',
      icon: '📊',
      features: ['Risk Analysis', 'Health Score', 'Personalized Plans', 'Progress Reports'],
      color: 'bg-purple-500',
      href: '/assessment'
    },
    {
      title: 'Doctor Consultations',
      description: 'Connect with certified healthcare professionals for personalized medical advice and treatment plans.',
      icon: '👨‍⚕️',
      features: ['Video Calls', 'Chat Support', 'Prescription Help', 'Follow-up Care'],
      color: 'bg-red-500',
      href: '/consultation'
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-poppins font-bold text-gray-900 mb-4">
            Our Services
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Comprehensive healthcare solutions designed to help you manage obesity and diabetes effectively.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-white rounded-lg shadow-sm border hover:shadow-md transition-shadow duration-200">
              <div className="p-6">
                {/* Icon */}
                <div className={`w-16 h-16 ${service.color} rounded-full flex items-center justify-center mx-auto mb-4`}>
                  <span className="text-3xl">{service.icon}</span>
                </div>

                {/* Title */}
                <h3 className="text-xl font-poppins font-semibold text-gray-900 mb-3 text-center">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-gray-600 text-sm mb-4 text-center leading-relaxed">
                  {service.description}
                </p>

                {/* Features */}
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-sm text-gray-700">
                      <span className="text-green-500 mr-2">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <Link
                  href={service.href}
                  className="block w-full bg-red-600 text-white text-center py-2 px-4 rounded-lg font-medium hover:bg-red-700 transition-colors"
                >
                  Learn More
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Services */}
        <div className="mt-16 bg-gray-50 rounded-lg p-8">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-poppins font-bold text-gray-900 mb-4">
              Additional Support Services
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-xl">🛒</span>
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Health Store</h4>
              <p className="text-sm text-gray-600">Premium supplements and health products</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-xl">📚</span>
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Health Blog</h4>
              <p className="text-sm text-gray-600">Expert articles and health tips</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-xl">📞</span>
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">24/7 Support</h4>
              <p className="text-sm text-gray-600">Round-the-clock customer assistance</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
