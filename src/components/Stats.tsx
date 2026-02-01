const Stats = () => {
  const stats = [
    {
      number: '10,000+',
      label: 'Active Users',
      description: 'People managing their health with our platform',
      icon: '👥'
    },
    {
      number: '95%',
      label: 'Success Rate',
      description: 'Users achieve their health goals within 6 months',
      icon: '🎯'
    },
    {
      number: '500+',
      label: 'Expert Doctors',
      description: 'Certified healthcare professionals on our team',
      icon: '👨‍⚕️'
    },
    {
      number: '4.9/5',
      label: 'User Rating',
      description: 'Average rating from satisfied users',
      icon: '⭐'
    }
  ];

  return (
    <section className="py-16 bg-red-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-poppins font-bold text-white mb-4">
            Proven Results
          </h2>
          <p className="text-lg text-red-100 max-w-2xl mx-auto">
            Join thousands of users who have transformed their health with our comprehensive platform.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="w-20 h-20 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">{stat.icon}</span>
              </div>
              <div className="text-4xl font-poppins font-bold text-white mb-2">
                {stat.number}
              </div>
              <div className="text-xl font-semibold text-red-100 mb-2">
                {stat.label}
              </div>
              <div className="text-red-200 text-sm">
                {stat.description}
              </div>
            </div>
          ))}
        </div>

        {/* Additional Metrics */}
        <div className="mt-16 bg-white bg-opacity-10 rounded-lg p-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-red-500 mb-2">35 lbs</div>
              <div className="text-red-600">Average Weight Loss</div>
              <div className="text-red-600 text-sm mt-1">in 6 months</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-red-500 mb-2">2.1%</div>
              <div className="text-red-600">HbA1c Reduction</div>
              <div className="text-red-600 text-sm mt-1">diabetes management</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-red-500 mb-2">87%</div>
              <div className="text-red-600">Medication Reduction</div>
              <div className="text-red-600 text-sm mt-1">for diabetes patients</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Stats;
