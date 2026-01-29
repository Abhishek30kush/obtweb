const TrustBadges = () => {
  const badges = [
    {
      name: 'FDA Approved',
      icon: '🏥',
      description: 'All products meet FDA standards'
    },
    {
      name: 'HIPAA Compliant',
      icon: '🔒',
      description: 'Your data is secure and private'
    },
    {
      name: 'Doctor Verified',
      icon: '👨‍⚕️',
      description: 'All plans reviewed by medical professionals'
    },
    {
      name: 'AI Powered',
      icon: '🤖',
      description: 'Advanced AI for personalized recommendations'
    },
    {
      name: '24/7 Support',
      icon: '📞',
      description: 'Round-the-clock customer support'
    },
    {
      name: 'Money Back Guarantee',
      icon: '💰',
      description: '30-day satisfaction guarantee'
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-poppins font-bold text-gray-900 mb-4">
            Trusted by Thousands
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Join over 10,000 satisfied users who have transformed their health with our platform
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {badges.map((badge, index) => (
            <div
              key={index}
              className="text-center group hover:scale-105 transition-transform duration-200"
            >
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-red-200 transition-colors">
                <span className="text-2xl">{badge.icon}</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">{badge.name}</h3>
              <p className="text-sm text-gray-600">{badge.description}</p>
            </div>
          ))}
        </div>

        {/* Additional Trust Indicators */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="bg-gray-50 rounded-lg p-6">
            <div className="text-3xl font-bold text-red-600 mb-2">4.9/5</div>
            <div className="text-sm text-gray-600 mb-1">Average Rating</div>
            <div className="flex justify-center space-x-1">
              {[...Array(5)].map((_, i) => (
                <span key={i} className="text-yellow-400">⭐</span>
              ))}
            </div>
          </div>

          <div className="bg-gray-50 rounded-lg p-6">
            <div className="text-3xl font-bold text-red-600 mb-2">95%</div>
            <div className="text-sm text-gray-600 mb-1">Success Rate</div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-red-600 h-2 rounded-full w-19/20"></div>
            </div>
          </div>
          <div className="bg-gray-50 rounded-lg p-6">
            <div className="text-3xl font-bold text-red-600 mb-2">500+</div>
            <div className="text-sm text-gray-600 mb-1">Expert Doctors</div>
            <div className="text-xs text-gray-500">Certified healthcare professionals</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustBadges;
