const Transformations = () => {
  const transformations = [
    {
      name: 'Rahul',
      age: 45,
      before: { weight: '185 lbs', bmi: 32.1 },
      after: { weight: '145 lbs', bmi: 24.8 },
      weightLoss: '40 lbs',
      duration: '8 months',
      testimonial: 'This platform completely changed my life. The personalized diet plans and regular check-ins kept me motivated throughout my weight loss journey.',
      image: '/api/placeholder/300/400'
    },
    {
      name: 'Neha',
      age: 52,
      before: { weight: '210 lbs', bmi: 31.8 },
      after: { weight: '175 lbs', bmi: 26.6 },
      weightLoss: '35 lbs',
      duration: '6 months',
      testimonial: 'Managing diabetes became so much easier with the AI-powered meal suggestions and blood sugar tracking. My HbA1c dropped from 8.2% to 6.1%.',
      image: '/api/placeholder/300/400'
    },
    {
      name: 'Kunal',
      age: 38,
      before: { weight: '165 lbs', bmi: 29.4 },
      after: { weight: '135 lbs', bmi: 24.2 },
      weightLoss: '30 lbs',
      duration: '5 months',
      testimonial: 'The doctor consultations and health coaching gave me the support I needed. I not only lost weight but also learned sustainable healthy habits.',
      image: '/api/placeholder/300/400'
    }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-poppins font-bold text-gray-900 mb-4">
            Real Transformations
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            See how our users have transformed their health and lives with our comprehensive obesity and diabetes management platform.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {transformations.map((transformation, index) => (
            <div key={index} className="bg-white rounded-lg shadow-sm border overflow-hidden">
              {/* Image Placeholder */}
              <div className="h-48 bg-gradient-to-br from-red-100 to-red-200 flex items-center justify-center">
                <span className="text-4xl">👤</span>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="text-center mb-4">
                  <h3 className="text-xl font-poppins font-semibold text-gray-900">
                    {transformation.name}, {transformation.age}
                  </h3>
                  <div className="text-red-600 font-semibold text-lg">
                    Lost {transformation.weightLoss} in {transformation.duration}
                  </div>
                </div>

                {/* Before/After Stats */}
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="text-center p-3 bg-red-50 rounded-lg">
                    <div className="text-sm text-gray-600">Before</div>
                    <div className="font-semibold text-gray-900">{transformation.before.weight}</div>
                    <div className="text-xs text-gray-500">BMI: {transformation.before.bmi}</div>
                  </div>
                  <div className="text-center p-3 bg-green-50 rounded-lg">
                    <div className="text-sm text-gray-600">After</div>
                    <div className="font-semibold text-gray-900">{transformation.after.weight}</div>
                    <div className="text-xs text-gray-500">BMI: {transformation.after.bmi}</div>
                  </div>
                </div>

                {/* Testimonial */}
                <blockquote className="text-gray-600 text-sm italic">
                  "{transformation.testimonial}"
                </blockquote>
              </div>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-16 bg-white rounded-lg shadow-sm border p-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-red-600 mb-2">10,000+</div>
              <div className="text-gray-600">Successful Transformations</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-red-600 mb-2">85%</div>
              <div className="text-gray-600">Average Weight Loss</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-red-600 mb-2">6.2%</div>
              <div className="text-gray-600">Avg HbA1c Reduction</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-red-600 mb-2">95%</div>
              <div className="text-gray-600">User Satisfaction</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Transformations;
