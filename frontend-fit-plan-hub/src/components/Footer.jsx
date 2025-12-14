export default function Footer() {
  return (
    <footer
      className="text-white border-t border-gray-800"
      style={{
        background:
          "linear-gradient(135deg, #2C2B30 0%, #4F4F51 50%, #D6D6D6 100%)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          
          {/* Brand Section – Left */}
          <div className="space-y-4">
            <div className="text-2xl font-bold text-white">
              Fit Plan Hub
            </div>
            <p className="text-gray-200 text-sm max-w-md">
              Where expert guidance meets your personal fitness goals.
            </p>
          </div>

          {/* Contact Section – Right */}
          <div className="md:text-right">
            <h3 className="text-lg font-semibold mb-4">Contact</h3>
            <ul className="space-y-2 text-gray-800 text-sm">
              <li>123 Fitness Street, Gym City, GC 12345</li>
              <li>support@fitplanhub.com</li>
              <li>+1 (555) 123-4567</li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-800 text-sm">
          <p>&copy; {new Date().getFullYear()} Fit Plan Hub. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
