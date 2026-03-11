import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Book, Trophy, Users, ShieldCheck, MapPin, GraduationCap, Calendar, Heart, Home, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const location = useLocation();

  const navItems = [
    { name: 'Home', path: '/', icon: Home },
    { name: 'Facilities', path: '/', icon: LayoutDashboard },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
                G
              </div>
              <div className="flex flex-col">
                <span className="text-blue-950 font-bold text-lg leading-tight">GCEE</span>
                <span className="text-slate-500 text-xs font-medium">Facilities Portal</span>
              </div>
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className="text-slate-600 hover:text-blue-600 font-medium transition-colors"
              >
                {item.name}
              </Link>
            ))}
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-slate-600">
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-slate-200 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className="block px-3 py-2 text-slate-600 font-medium hover:bg-slate-50 rounded-md"
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Footer = () => (
  <footer className="bg-slate-950 text-slate-400 py-12 mt-20">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        <div className="col-span-1 md:col-span-1">
          <div className="flex items-center space-x-2 mb-6 text-white">
            <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center font-bold">G</div>
            <span className="font-bold text-xl">GCEE</span>
          </div>
          <p className="max-w-xs text-sm">
            Government College of Engineering, Erode. Dedicated to excellence in engineering education and student well-being.
          </p>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-6 uppercase text-sm tracking-widest">Connect</h4>
          <ul className="space-y-4 text-sm">
            <li><a href="https://gcee.ac.in" className="hover:text-white transition-colors">Official Website</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Campus Map</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-6 uppercase text-sm tracking-widest">Address</h4>
          <p className="text-sm leading-relaxed">
            GCEE, Erode District,<br />
            Tamil Nadu, India.
          </p>
        </div>
      </div>
      <div className="border-t border-slate-800 mt-12 pt-8 text-center text-xs">
        <p>&copy; {new Date().getFullYear()} Government College of Engineering, Erode. All rights reserved.</p>
      </div>
    </div>
  </footer>
);

export const Layout = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col bg-[#fdfdfd]">
      <Navbar />
      <main className="flex-grow">
        {children}
      </main>
      <Footer />
    </div>
  );
};
