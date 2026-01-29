import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">H</span>
              </div>
              <span className="font-poppins font-semibold text-xl">
                HealthCare
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              AI-powered health platform helping you manage obesity and diabetes
              with personalized diet plans, medical consultations, and health products.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="text-gray-400 hover:text-white transition-colors"
                aria-label="Facebook"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-white transition-colors"
                aria-label="Twitter"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                </svg>
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-white transition-colors"
                aria-label="LinkedIn"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-white transition-colors"
                aria-label="Instagram"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12.017 0C8.396 0 7.609.034 6.298.134c-1.311.1-2.204.267-2.99.567a5.95 5.95 0 00-2.157.884A5.95 5.95 0 00.567 3.741C.267 4.527.1 5.42.034 6.731.034 8.042 0 8.829 0 12.45s.034 4.408.134 5.719c.1 1.311.267 2.204.567 2.99a5.95 5.95 0 001.372 2.157 5.95 5.95 0 002.157 1.372c.786.3 1.679.467 2.99.567 1.311.1 2.098.134 5.719.134s4.408-.034 5.719-.134c1.311-.1 2.204-.267 2.99-.567a5.95 5.95 0 002.157-1.372 5.95 5.95 0 001.372-2.157c.3-.786.467-1.679.567-2.99.1-1.311.134-2.098.134-5.719s-.034-4.408-.134-5.719c-.1-1.311-.267-2.204-.567-2.99a5.95 5.95 0 00-1.372-2.157A5.95 5.95 0 0019.71.567c-.786-.3-1.679-.467-2.99-.567C16.408.034 15.621 0 12 0zm0 2.163c4.351 0 4.897.016 6.622.093 1.676.075 2.585.34 3.204.567a3.786 3.786 0 011.442.888 3.786 3.786 0 01.888 1.442c.227.619.492 1.528.567 3.204.077 1.725.093 2.271.093 6.622s-.016 4.897-.093 6.622c-.075 1.676-.34 2.585-.567 3.204a3.786 3.786 0 01-.888 1.442 3.786 3.786 0 01-1.442.888c-.619.227-1.528.492-3.204.567-1.725.077-2.271.093-6.622.093s-4.897-.016-6.622-.093c-1.676-.075-2.585-.34-3.204-.567a3.786 3.786 0 01-1.442-.888 3.786 3.786 0 01-.888-1.442c-.227-.619-.492-1.528-.567-3.204C2.246 15.897 2.23 15.351 2.23 12s.016-4.897.093-6.622c.075-1.676.34-2.585.567-3.204a3.786 3.786 0 01.888-1.442 3.786 3.786 0 011.442-.888c.619-.227 1.528-.492 3.204-.567 1.725-.077 2.271-.093 6.622-.093zm0 3.678a8.837 8.837 0 100 17.674 8.837 8.837 0 000-17.674zM12.017 6.8a5.2 5.2 0 110 10.4 5.2 5.2 0 010-10.4zm0 2.163a3.037 3.037 0 100 6.074 3.037 3.037 0 000-6.074zm6.406-3.845a1.44 1.44 0 11-2.88 0 1.44 1.44 0 012.88 0z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-poppins font-semibold text-lg">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="text-gray-400 hover:text-white transition-colors text-sm">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-gray-400 hover:text-white transition-colors text-sm">
                  Our Services
                </Link>
              </li>
              <li>
                <Link href="/assessment" className="text-gray-400 hover:text-white transition-colors text-sm">
                  Health Assessment
                </Link>
              </li>
              <li>
                <Link href="/shop" className="text-gray-400 hover:text-white transition-colors text-sm">
                  Health Shop
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-gray-400 hover:text-white transition-colors text-sm">
                  Health Blog
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-400 hover:text-white transition-colors text-sm">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h3 className="font-poppins font-semibold text-lg">Services</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/services/obesity" className="text-gray-400 hover:text-white transition-colors text-sm">
                  Obesity Management
                </Link>
              </li>
              <li>
                <Link href="/services/diabetes" className="text-gray-400 hover:text-white transition-colors text-sm">
                  Diabetes Care
                </Link>
              </li>
              <li>
                <Link href="/services/consultation" className="text-gray-400 hover:text-white transition-colors text-sm">
                  Doctor Consultation
                </Link>
              </li>
              <li>
                <Link href="/services/diet" className="text-gray-400 hover:text-white transition-colors text-sm">
                  Diet Planning
                </Link>
              </li>
              <li>
                <Link href="/services/products" className="text-gray-400 hover:text-white transition-colors text-sm">
                  Health Products
                </Link>
              </li>
              <li>
                <Link href="/services/coaching" className="text-gray-400 hover:text-white transition-colors text-sm">
                  Health Coaching
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="font-poppins font-semibold text-lg">Contact Info</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <svg className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span className="text-gray-400 text-sm">
                  123 Health Street<br />
                  Medical City, MC 12345
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <svg className="w-5 h-5 text-red-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span className="text-gray-400 text-sm">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-3">
                <svg className="w-5 h-5 text-red-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span className="text-gray-400 text-sm">info@healthcare.com</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2024 HealthCare Platform. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link href="/privacy" className="text-gray-400 hover:text-white transition-colors text-sm">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-gray-400 hover:text-white transition-colors text-sm">
                Terms of Service
              </Link>
              <Link href="/cookies" className="text-gray-400 hover:text-white transition-colors text-sm">
                Cookie Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
