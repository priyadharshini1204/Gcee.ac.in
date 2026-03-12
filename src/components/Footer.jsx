export default function Footer() {
  return (
    <footer className="bg-[#0f1e5c] text-white mt-auto">
      <div className="bg-[#f0b429] h-1 w-full" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About */}
          <div>
            <h3 className="text-[#f0b429] font-serif font-bold text-lg mb-3">GCE Erode</h3>
            <p className="text-gray-300 text-sm leading-relaxed">
              Government College of Engineering, Erode (Formerly IRTT) is a premier government engineering 
              college affiliated to Anna University, Chennai, located on a 200-acre lush green campus.
            </p>
          </div>
          {/* Links */}
          <div>
            <h3 className="text-[#f0b429] font-serif font-bold text-lg mb-3">Quick Links</h3>
            <ul className="space-y-1 text-sm text-gray-300">
              <li><a href="https://www.gcee.ac.in" target="_blank" rel="noopener noreferrer" className="hover:text-[#f0b429] transition-colors">Official Website</a></li>
              <li><a href="https://www.gcee.ac.in/aboutus.php" target="_blank" rel="noopener noreferrer" className="hover:text-[#f0b429] transition-colors">About GCEE</a></li>
              <li><a href="https://www.gcee.ac.in/irttmedia.php" target="_blank" rel="noopener noreferrer" className="hover:text-[#f0b429] transition-colors">Media Gallery</a></li>
              <li><a href="https://www.gcee.ac.in/Fees/GCEEFees.jpeg" target="_blank" rel="noopener noreferrer" className="hover:text-[#f0b429] transition-colors">Fee Structure</a></li>
            </ul>
          </div>
          {/* Contact */}
          <div>
            <h3 className="text-[#f0b429] font-serif font-bold text-lg mb-3">Contact</h3>
            <div className="text-sm text-gray-300 space-y-1">
              <p>NH-81, Chithode – Bhavani Road</p>
              <p>Erode – 638 316, Tamil Nadu</p>
              <p>📞 +91-0424-2533579</p>
              <p>✉️ gceeprincipal@gmail.com</p>
            </div>
          </div>
        </div>
        <div className="border-t border-white/20 mt-6 pt-4 text-center text-xs text-gray-400">
          © {new Date().getFullYear()} Government College of Engineering, Erode. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
