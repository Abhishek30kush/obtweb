const DoctorEndorsements = () => {
  const doctors = [
    {
      name: 'Dr. Nitish Goyal',
      specialty: 'Endocrinologist',
      hospital: 'Mayo Clinic',
      image: '/api/placeholder/150/150',
      quote: 'This platform provides evidence-based, personalized care that complements traditional medical treatment. The AI-driven insights help patients make better lifestyle choices.',
      rating: 5
    },
    {
      name: 'Dr. Prerak Chaturvedi',
      specialty: 'Internal Medicine',
      hospital: 'Cleveland Clinic',
      image: '/api/placeholder/150/150',
      quote: 'I recommend this platform to my patients because it empowers them with knowledge and tools for sustainable health management.',
      rating: 5
    },
    {
      name: 'Dr. Prateek Chaturvedi',
      specialty: 'Nutritionist',
      hospital: 'Johns Hopkins',
      image: '/api/placeholder/150/150',
      quote: 'The diet planning algorithms are sophisticated and take into account individual metabolic needs. Excellent work!',
      rating: 5
    }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-poppins font-bold text-gray-900 mb-4">
            Trusted by Medical Professionals
          </h2>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto">
            Leading doctors and healthcare providers endorse our platform for its clinical accuracy and patient outcomes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {doctors.map((doctor, index) => (
            <div key={index} className="bg-white rounded-lg shadow-sm border p-6 text-center">
              {/* Doctor Image */}
              <div className="w-24 h-24 bg-gradient-to-br from-red-100 to-red-200 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">👨‍⚕️</span>
              </div>

              {/* Doctor Info */}
              <h3 className="text-xl font-poppins font-semibold text-gray-900 mb-1">
                {doctor.name}
              </h3>
              <p className="text-red-600 font-medium mb-1">{doctor.specialty}</p>
              <p className="text-sm text-gray-600 mb-4">{doctor.hospital}</p>

              {/* Rating */}
              <div className="flex justify-center mb-4">
                {[...Array(doctor.rating)].map((_, i) => (
                  <span key={i} className="text-yellow-400 text-lg">⭐</span>
                ))}
              </div>

              {/* Quote */}
              <blockquote className="text-gray-700 italic text-sm">
                "{doctor.quote}"
              </blockquote>
            </div>
          ))}
        </div>

        {/* Additional Endorsements */}
        <div className="mt-16 bg-white rounded-lg shadow-sm border p-8">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-poppins font-bold text-gray-900 mb-4">
              Clinical Partnerships
            </h3>
            <p className="text-gray-700">
              Our platform is clinically validated and partnered with leading healthcare institutions
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-3">
                <span className="text-2xl">🏥</span>
              </div>
              <span className="font-semibold text-gray-900">Mayo Clinic</span>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-3">
                <span className="text-2xl">🏥</span>
              </div>
              <span className="font-semibold text-gray-900">Cleveland Clinic</span>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-3">
                <span className="text-2xl">🏥</span>
              </div>
              <span className="font-semibold text-gray-900">Johns Hopkins</span>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-3">
                <span className="text-2xl">🏥</span>
              </div>
              <span className="font-semibold text-gray-900">Harvard Medical</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DoctorEndorsements;
