import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { facilities } from '../data/facilities';
import { ArrowRight } from 'lucide-react';

const FacilityCard = ({ facility, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      whileHover={{ y: -5 }}
      className="group relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100"
    >
      <div className="relative h-48 overflow-hidden">
        <div className="absolute inset-0 bg-blue-900/10 group-hover:bg-transparent transition-colors z-10" />
        <img
          src={facility.image}
          alt={facility.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">
          {facility.name}
        </h3>
        <p className="text-slate-600 text-sm leading-relaxed mb-6 line-clamp-2">
          {facility.shortDescription}
        </p>
        <Link
          to={`/facility/${facility.id}`}
          className="inline-flex items-center text-sm font-semibold text-blue-600 hover:text-blue-700 underline-offset-4 hover:underline transition-all"
        >
          Explore Details <ArrowRight className="ml-2 w-4 h-4" />
        </Link>
      </div>
    </motion.div>
  );
};

const Home = () => {
  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 bg-blue-900 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-400 via-transparent to-transparent animate-pulse" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <span className="inline-block px-4 py-1.5 mb-6 text-sm font-bold tracking-wider text-blue-100 uppercase bg-blue-800 rounded-full">
              Excellence at Government College of Engineering, Erode
            </span>
            <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight">
              World-Class <span className="text-blue-300">Campus Facilities</span>
            </h1>
            <p className="max-w-2xl mx-auto text-blue-100 text-lg md:text-xl font-medium opacity-90">
              Discover the resources and infrastructure that empower our students to achieve greatness in engineering and beyond.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Facilities Grid */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 space-y-4 md:space-y-0">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Our Facilities</h2>
            <div className="w-20 h-1.5 bg-blue-600 mt-4 rounded-full" />
          </div>
          <p className="text-slate-500 max-w-md text-sm">
            We provide a holistic environment ranging from academic resources to sports and extracurricular development.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {facilities.map((facility, index) => (
            <FacilityCard key={facility.id} facility={facility} index={index} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
