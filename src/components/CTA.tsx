import Link from 'next/link';

const CTA = () => {
  return (
    <section className="py-16 bg-red-600">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-poppins font-bold text-white mb-6">
          Ready to Transform Your Health?
        </h2>
        <p className="text-lg md:text-xl text-red-100 mb-8 max-w-2xl mx-auto">
          Join thousands of users who have successfully managed their obesity and diabetes with our comprehensive platform.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
          <Link
            href="/assessment"
            className="bg-white text-red-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors"
          >
            Start Free Assessment
          </Link>
          <Link
            href="/signup"
            className="bg-red-700 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-red-800 transition-colors border-2 border-red-500"
          >
            Create Account
          </Link>
        </div>

        <div className="text-red-200 text-sm">
          <p className="mb-2">✓ No credit card required • ✓ Free 7-day trial • ✓ Cancel anytime</p>
          <p>✓ HIPAA compliant • ✓ Doctor reviewed • ✓ 24/7 support</p>
        </div>
      </div>
    </section>
  );
};

export default CTA;
