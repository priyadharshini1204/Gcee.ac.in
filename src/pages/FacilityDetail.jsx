import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { facilities } from '../data/facilities';
import { ArrowLeft, BookOpen, Trophy, Shield, Coffee, Bus, GraduationCap, Users, Calendar, Home as HomeIcon, CheckCircle2, Info } from 'lucide-react';

const FacilityDetail = () => {
  const { id } = useParams();
  const facility = facilities.find(f => f.id === id);

  if (!facility) return <Navigate to="/" />;

  const getIcon = (name) => {
    switch(name.toLowerCase()) {
      case 'library': return <BookOpen className="w-6 h-6" />;
      case 'sports': return <Trophy className="w-6 h-6" />;
      case 'auditorium': return <Users className="w-6 h-6" />;
      case 'cafeteria': return <Coffee className="w-6 h-6" />;
      case 'transport': return <Bus className="w-6 h-6" />;
      case 'scholarships': return <GraduationCap className="w-6 h-6" />;
      case 'hostels': return <HomeIcon className="w-6 h-6" />;
      default: return <Info className="w-6 h-6" />;
    }
  };

  return (
    <div className="bg-white min-h-screen">
      {/* Detail Hero */}
      <section className="relative h-[60vh] flex items-end">
        <div className="absolute inset-0 z-0">
          <img 
            src={facility.image} 
            alt={facility.name} 
            className="w-full h-full object-cover" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/40 to-transparent" />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pb-16 w-full">
          <Link 
            to="/" 
            className="inline-flex items-center text-blue-200 hover:text-white mb-8 transition-colors group"
          >
            <ArrowLeft className="mr-2 w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            Back to All Facilities
          </Link>
          <div className="flex items-center space-x-4 mb-4">
             <div className="p-3 bg-blue-600/30 backdrop-blur-md rounded-xl text-blue-400 border border-blue-500/30">
               {getIcon(facility.name)}
             </div>
             <span className="text-blue-100 font-semibold tracking-widest text-sm uppercase">Facility Details</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-white">{facility.name}</h1>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          <div className="lg:col-span-8 space-y-12">
            
            {/* dynamic content rendering based on facility type */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="prose prose-slate prose-lg max-w-none"
            >
              <h2 className="text-3xl font-bold text-slate-900 mb-6">About {facility.name}</h2>
              <p className="text-slate-600 leading-relaxed text-xl mb-12">
                {facility.content.overview || facility.content.about || facility.content.discipline}
              </p>

              {facility.content.details && (
                <div className="mt-8 prose prose-slate max-w-none">
                  <p className="text-slate-600 leading-relaxed bg-slate-50 p-6 rounded-2xl border border-slate-100">
                    {facility.content.details}
                  </p>
                </div>
              )}

              {/* Special Sections based on data */}
              {facility.content.digitalKnowledgeCentre && (
                <div className="bg-blue-50 p-8 rounded-2xl border border-blue-100 mt-12">
                  <h3 className="text-2xl font-bold text-blue-900 mb-4 flex items-center">
                    <BookOpen className="mr-3 text-blue-600" /> Digital Knowledge Centre
                  </h3>
                  <p className="text-blue-800 opacity-90">{facility.content.digitalKnowledgeCentre}</p>
                </div>
              )}

              {facility.content.rules && (
                <div className="mt-12">
                   <h3 className="text-2xl font-bold text-slate-900 mb-6 flex items-center">
                    <Shield className="mr-3 text-red-600" /> Rules and Guidelines
                  </h3>
                   <ul className="space-y-4">
                    {Array.isArray(facility.content.rules) ? facility.content.rules.map((rule, idx) => (
                      <li key={idx} className="flex items-start bg-slate-50 p-4 rounded-lg border border-slate-100">
                        <CheckCircle2 className="mr-4 w-6 h-6 text-green-500 shrink-0 mt-0.5" />
                        <span className="text-slate-700 font-medium">{rule}</span>
                      </li>
                    )) : null}
                  </ul>
                </div>
              )}

              {facility.content.management && (
                <div className="bg-slate-900 text-white p-8 rounded-2xl border border-slate-800 shadow-xl mt-12">
                  <h3 className="text-2xl font-bold mb-4 flex items-center text-blue-400">
                    <Users className="mr-3" /> Hostel Management
                  </h3>
                  <p className="text-slate-300 leading-relaxed italic">{facility.content.management}</p>
                </div>
              )}

              {facility.content.inventory && (
                <div className="bg-amber-50 p-8 rounded-2xl border border-amber-100 mt-12">
                  <h3 className="text-2xl font-bold text-amber-900 mb-4 flex items-center">
                    <Info className="mr-3 text-amber-600" /> Room Inventory
                  </h3>
                  <p className="text-amber-800 font-medium">{facility.content.inventory}</p>
                </div>
              )}

              {facility.content.guidelines && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
                  {facility.content.guidelines.map((g, idx) => (
                    <div key={idx} className="p-6 bg-slate-50 rounded-xl border border-slate-100">
                      <h4 className="font-bold text-slate-900 mb-2">{g.title}</h4>
                      <p className="text-slate-600 text-sm">{g.detail}</p>
                    </div>
                  ))}
                </div>
              )}

              {facility.content.resources && (
                <div className="mt-12 overflow-hidden rounded-2xl border border-slate-200">
                  <h3 className="px-6 py-4 bg-slate-50 font-bold text-slate-900 border-b border-slate-200">Book Resources</h3>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                      <thead className="bg-slate-50/50">
                        <tr>
                          <th className="px-6 py-4 font-bold text-slate-900">Categories Of Books</th>
                          {facility.id === 'library' ? (
                            <>
                              <th className="px-6 py-4 font-bold text-slate-900">No. of Volumes</th>
                              <th className="px-6 py-4 font-bold text-slate-900">No. of Titles</th>
                            </>
                          ) : (
                            <th className="px-6 py-4 font-bold text-slate-900">Availability</th>
                          )}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {facility.content.resources.map((item, idx) => (
                          <tr key={idx} className="hover:bg-slate-50/50 transition-colors text-slate-600">
                            <td className="px-6 py-4 font-medium text-slate-900">{item.type}</td>
                            {facility.id === 'library' ? (
                              <>
                                <td className="px-6 py-4">{item.volumes}</td>
                                <td className="px-6 py-4">{item.titles}</td>
                              </>
                            ) : (
                              <td className="px-6 py-4">{item.count}</td>
                            )}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {facility.id === 'library' && facility.content.eJournals && (
                <div className="mt-12 overflow-hidden rounded-2xl border border-slate-200">
                  <h3 className="px-6 py-4 bg-slate-50 font-bold text-slate-900 border-b border-slate-200">Online E-Journals</h3>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                      <thead className="bg-slate-50/50">
                        <tr>
                          <th className="px-6 py-4 font-bold text-slate-900 w-1/3">Disciplines</th>
                          <th className="px-6 py-4 font-bold text-slate-900">Publisher's</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {facility.content.eJournals.map((item, idx) => (
                          <tr key={idx} className="hover:bg-slate-50/50 transition-colors text-slate-600">
                            <td className="px-6 py-4 font-medium text-slate-900">{item.discipline}</td>
                            <td className="px-6 py-4 leading-relaxed">{item.publishers}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Sports Specific Content */}
              {facility.id === 'sports' && (
                <div className="space-y-12">
                  {/* Outdoor Games Table */}
                  <div className="overflow-hidden rounded-2xl border border-slate-200">
                    <h3 className="px-6 py-4 bg-emerald-50 font-bold text-emerald-900 border-b border-emerald-100 uppercase tracking-wider text-sm">Outdoor Games</h3>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-sm">
                        <thead className="bg-slate-50">
                          <tr>
                            <th className="px-6 py-4 font-bold text-slate-900">Name of the Court</th>
                            <th className="px-6 py-4 font-bold text-slate-900">Size Of the Ground</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {facility.content.outdoor.map((item, idx) => (
                            <tr key={idx} className="hover:bg-slate-50/50 transition-colors">
                              <td className="px-6 py-4 font-medium text-slate-900">{item.name}</td>
                              <td className="px-6 py-4 text-slate-600">{item.size}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Indoor Games */}
                  <div className="bg-amber-50 p-8 rounded-2xl border border-amber-100">
                    <h3 className="text-xl font-bold text-amber-900 mb-4 uppercase tracking-wider text-sm">Indoor Games</h3>
                    <p className="text-amber-800 text-sm mb-4">Indoor stadium area: {facility.content.indoorStadium}</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {facility.content.indoor.map((game, idx) => (
                        <div key={idx} className="flex items-center space-x-3 bg-white p-3 rounded-lg border border-amber-200">
                          <CheckCircle2 className="w-4 h-4 text-amber-600" />
                          <span className="text-amber-900 font-medium">{game}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Gymnasium */}
                  <div className="bg-blue-50 p-8 rounded-2xl border border-blue-100">
                    <h3 className="text-xl font-bold text-blue-900 mb-4 uppercase tracking-wider text-sm">Multi Gymnasium</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {facility.content.gymnasium.map((item, idx) => (
                        <div key={idx} className="flex items-center space-x-3 bg-white p-3 rounded-lg border border-blue-200">
                          <CheckCircle2 className="w-4 h-4 text-blue-600" />
                          <span className="text-blue-900 font-medium">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Competition Details */}
                  <div className="space-y-6">
                    <div className="prose prose-slate max-w-none">
                      <h3 className="text-2xl font-bold text-slate-900">Competition Of Extramural</h3>
                      <p className="text-slate-600 leading-relaxed italic border-l-4 border-blue-600 pl-6 py-2">
                        {facility.content.extramural}
                      </p>
                    </div>
                    <div className="prose prose-slate max-w-none">
                      <h3 className="text-2xl font-bold text-slate-900">Intramural and College Annual Functions</h3>
                      <p className="text-slate-600 leading-relaxed">
                        {facility.content.intramural}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Original dynamically rendered sections (modified to skip sports if already handled) */}
              {facility.id !== 'sports' && (
                <>
                  {facility.content.digitalKnowledgeCentre && (
                    <div className="bg-blue-50 p-8 rounded-2xl border border-blue-100 mt-12">
                      <h3 className="text-2xl font-bold text-blue-900 mb-4 flex items-center">
                        <BookOpen className="mr-3 text-blue-600" /> Digital Knowledge Centre
                      </h3>
                      <p className="text-blue-800 opacity-90">{facility.content.digitalKnowledgeCentre}</p>
                    </div>
                  )}

                  {facility.content.rules && (
                    <div className="mt-12">
                       <h3 className="text-2xl font-bold text-slate-900 mb-6 flex items-center">
                        <Shield className="mr-3 text-red-600" /> Rules and Guidelines
                      </h3>
                       <ul className="space-y-4">
                        {Array.isArray(facility.content.rules) ? facility.content.rules.map((rule, idx) => (
                          <li key={idx} className="flex items-start bg-slate-50 p-4 rounded-lg border border-slate-100">
                            <CheckCircle2 className="mr-4 w-6 h-6 text-green-500 shrink-0 mt-0.5" />
                            <span className="text-slate-700 font-medium">{rule}</span>
                          </li>
                        )) : null}
                      </ul>
                    </div>
                  )}

                  {/* Top Performers Spotlight */}
                  {facility.id === 'top-performers' && facility.content.spotlightAchievements && (
                    <div className="mt-12 space-y-12">
                      <h3 className="text-2xl font-bold text-slate-900 border-b-2 border-amber-500 pb-2 inline-block">Spotlight Achievements</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {facility.content.spotlightAchievements.map((award, idx) => (
                          <div key={idx} className="bg-white rounded-3xl overflow-hidden shadow-xl border border-slate-100 group">
                            <div className="aspect-video relative overflow-hidden">
                              <img 
                                src={award.image} 
                                alt={award.title} 
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                              />
                              <div className="absolute top-4 right-4 px-4 py-2 bg-black/60 backdrop-blur-md text-white text-xs font-bold rounded-full">
                                {award.date}
                              </div>
                            </div>
                            <div className="p-8">
                              <h4 className="text-xl font-bold text-slate-900 mb-4 group-hover:text-blue-600 transition-colors">
                                {award.title}
                              </h4>
                              <p className="text-slate-600 leading-relaxed text-sm">
                                {award.description}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Other sections... */}
                </>
              )}

              {/* Student Clubs Rendering */}
              {facility.id === 'student-club' && (
                <div className="space-y-12 mt-12">
                  <div className="prose prose-slate max-w-none">
                    <h3 className="text-2xl font-bold text-slate-900 border-b-2 border-blue-600 pb-2 inline-block">Department Technical Associations</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                      {facility.content.departmentAssociations.map((assoc, idx) => (
                        <div key={idx} className="flex items-center p-4 bg-blue-50/50 rounded-xl border border-blue-100/50 transition-all hover:bg-blue-50">
                          <Users className="w-5 h-5 text-blue-600 mr-4 shrink-0" />
                          <span className="text-slate-700 font-semibold text-sm">{assoc}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="prose prose-slate max-w-none">
                    <h3 className="text-2xl font-bold text-slate-900 border-b-2 border-emerald-600 pb-2 inline-block">Other Associations & Clubs</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                      {facility.content.otherAssociations.map((club, idx) => (
                        <div key={idx} className="flex items-center p-4 bg-emerald-50/50 rounded-xl border border-emerald-100/50 transition-all hover:bg-emerald-50">
                          <CheckCircle2 className="w-5 h-5 text-emerald-600 mr-4 shrink-0" />
                          <span className="text-slate-700 font-semibold text-sm">{club}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Categories / Event Types Rendering */}
              {facility.content.categories && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
                  {facility.content.categories.map((cat, idx) => (
                    <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                      <div className="flex items-center mb-4">
                        <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center text-blue-600 mr-4">
                          <Info size={20} />
                        </div>
                        <h4 className="text-lg font-bold text-slate-900">{cat.name}</h4>
                      </div>
                      <p className="text-slate-600 text-sm leading-relaxed">{cat.details}</p>
                    </div>
                  ))}
                </div>
              )}

              {/* General Features List */}
              {facility.content.features && (
                <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-4">
                  {facility.content.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center p-4 bg-slate-50 rounded-xl">
                      <div className="w-2 h-2 bg-blue-600 rounded-full mr-4" />
                      <span className="text-slate-700 font-medium">{feature}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* Scholarship Stats */}
              {facility.content.stats && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12 mb-12">
                  {facility.content.stats.map((stat, idx) => (
                    <div key={idx} className="bg-slate-900 text-white p-8 rounded-2xl border border-slate-800 shadow-xl relative overflow-hidden group">
                      <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform">
                        <GraduationCap size={64} />
                      </div>
                      <h4 className="text-xl font-bold mb-2 text-blue-400">{stat.category}</h4>
                      <div className="text-3xl font-black mb-1">{stat.amount}</div>
                      <p className="text-slate-400 text-sm">Disbursed for {stat.students} Students</p>
                    </div>
                  ))}
                </div>
              )}

              {facility.content.services && (
                <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-4">
                  {facility.content.services.map((service, idx) => (
                    <div key={idx} className="flex items-start p-4 bg-slate-50 rounded-xl">
                      <CheckCircle2 className="w-5 h-5 text-blue-600 mr-3 mt-0.5 shrink-0" />
                      <span className="text-slate-700 text-sm">{service}</span>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          </div>

          <div className="lg:col-span-4 space-y-8">
            {/* Quick Stats / Highlights Sidebar */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-slate-50 rounded-3xl p-8 border border-slate-100 shadow-sm sticky top-32"
            >
              <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-6">Highlights</h3>
              <div className="space-y-6">
                <div>
                  <p className="text-slate-400 text-xs mb-1">Facility Name</p>
                  <p className="text-slate-900 font-bold">{facility.name}</p>
                </div>
                <div>
                  <p className="text-slate-400 text-xs mb-1">Status</p>
                  <p className="text-green-600 font-bold flex items-center">
                    <span className="w-2 h-2 bg-green-500 rounded-full mr-2" /> Active
                  </p>
                </div>
                {facility.content.eJournals && typeof facility.content.eJournals[0] === 'string' && (
                   <div>
                    <p className="text-slate-400 text-xs mb-4">E-Journals Access</p>
                    <div className="flex flex-wrap gap-2">
                       {facility.content.eJournals.map(journal => (
                         <span key={journal} className="px-2 py-1 bg-blue-100 text-blue-700 text-[10px] font-bold rounded uppercase tracking-tighter">{journal}</span>
                       ))}
                    </div>
                  </div>
                )}
                {facility.content.capacity && (
                   <div>
                    <p className="text-slate-400 text-xs mb-2">Capacity</p>
                    {facility.content.capacity.map((c, i) => (
                      <p key={i} className="text-slate-900 font-bold text-sm mb-1">{c}</p>
                    ))}
                  </div>
                )}
              </div>

              <div className="mt-10 pt-10 border-t border-slate-200">
                <p className="text-slate-600 text-sm leading-relaxed italic">
                  "Excellence is not an act, but a habit. Our facilities are designed to foster this habit in every GCEE student."
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      
      {/* Mini Gallery Placeholder */}
      <section className="bg-slate-950 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-white mb-4">Facility Gallery</h2>
            <p className="text-slate-400">Glimpses of the {facility.name} infrastructure</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
             {facility.gallery ? (
               facility.gallery.map((img, i) => (
                 <div key={i} className="aspect-video bg-slate-900 rounded-2xl overflow-hidden group">
                   <img 
                    src={img} 
                    alt={`${facility.name} ${i}`}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                   />
                 </div>
               ))
             ) : (
               [1, 2, 3].map(i => (
                 <div key={i} className="aspect-video bg-slate-900 rounded-2xl overflow-hidden group">
                   <img 
                    src={`${facility.image}&sig=${i}`} 
                    alt={`${facility.name} ${i}`}
                    className="w-full h-full object-cover opacity-50 bg-blend-soft-light group-hover:scale-110 transition-transform duration-700" 
                   />
                 </div>
               ))
             )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default FacilityDetail;
