export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-primary text-white mt-16">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-xl font-bold mb-4">Filters</h3>
            <p className="text-gray-200 text-sm">
              All elearning
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">About Us</h4>
            <ul className="space-y-2 text-sm text-gray-200">
              <li>
                <a href="/" className="hover:text-white transition">
                  About Us
                </a>
              </li>
              <li>
                <a href="/" className="hover:text-white transition">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Customer Support */}
          <div>
            <h4 className="font-semibold mb-4">Follow Us</h4>
            <ul className="space-y-2 text-sm text-gray-200">
              <li>
                <a href="#" className="hover:text-white transition">
                  f
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  𝕏
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  📷
                </a>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h4 className="font-semibold mb-4"></h4>
            <div className="flex gap-4">
              <a href="#" className="hover:text-blue-300 transition" title="Facebook">
                f
              </a>
              <a href="#" className="hover:text-blue-300 transition" title="Twitter">
                𝕏
              </a>
              <a href="#" className="hover:text-blue-300 transition" title="Instagram">
                📷
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-500 pt-8 text-center text-sm text-gray-300">
          <p>&copy; {currentYear} American. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
