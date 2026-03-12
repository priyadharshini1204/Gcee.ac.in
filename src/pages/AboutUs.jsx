import { useNavigate } from 'react-router-dom'

const cards = [
  {
    id: 'overview',
    title: 'Overview',
    subtitle: 'of the College',
    description: 'Explore the rich history, academic excellence, and campus environment of GCE Erode, established in 1984.',
    icon: '🏛️',
    gradient: 'from-[#0f1e5c] to-[#1e3a8a]',
    accent: '#f0b429',
    route: '/about/overview',
    stats: [
      { label: 'Est. Year', value: '1984' },
      { label: 'Campus', value: '200 Acres' },
      { label: 'Students', value: '2000+' },
    ],
  },
  {
    id: 'principal',
    title: 'Principal',
    subtitle: 'Leadership & Vision',
    description: 'Meet Dr. Saradha, our distinguished Principal with 34 years of experience in engineering education.',
    icon: '👩‍🏫',
    image: '/principal.png',
    gradient: 'from-[#1a3c6e] to-[#2563eb]',
    accent: '#f0b429',
    route: '/about/principal',
    stats: [
      { label: 'Experience', value: '34 Yrs' },
      { label: 'Qualification', value: 'PhD' },
      { label: 'Specialization', value: 'Neural Networks' },
    ],
  },
  {
    id: 'gallery',
    title: 'Gallery',
    subtitle: 'Campus Life',
    description: 'A visual journey through our campus, infrastructure, events, laboratories, and student activities.',
    icon: '📸',
    image: '/gallery-main.png',
    gradient: 'from-[#1e4620] to-[#16a34a]',
    accent: '#f0b429',
    route: '/about/gallery',
    stats: [
      { label: 'Campus', value: 'Photos' },
      { label: 'Events', value: 'Moments' },
      { label: 'Labs', value: 'Facilities' },
    ],
  },
  {
    id: 'fees',
    title: 'Fees Details',
    subtitle: 'Fee Structure',
    description: 'Transparent and affordable fee structures for UG, PG and hostel facilities for all categories.',
    icon: '💰',
    gradient: 'from-[#5c1a1a] to-[#dc2626]',
    accent: '#f0b429',
    route: '/about/fees',
    stats: [
      { label: 'UG Fees', value: '₹29,450/yr' },
      { label: 'PG Fees', value: '₹18,910/yr' },
      { label: 'Hostel', value: 'Available' },
    ],
  },
]

export default function AboutUs() {
  const navigate = useNavigate()

  return (
    <div className="page-enter">
      {/* Hero Banner */}
      <div className="relative bg-[#0f1e5c] overflow-hidden">
        <div className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: 'repeating-linear-gradient(45deg, #f0b429 0, #f0b429 1px, transparent 0, transparent 50%)',
            backgroundSize: '20px 20px',
          }}
        />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5 text-[#f0b429] text-sm font-medium mb-4">
              🎓 Government College of Engineering, Erode
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white font-serif mb-4">
              About <span className="text-[#f0b429]">Us</span>
            </h1>
            <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
              Established in 1984, GCE Erode is a premier government engineering institution 
              dedicated to academic excellence and holistic student development.
            </p>
            {/* Stats bar */}
            <div className="mt-10 flex flex-wrap justify-center gap-6 md:gap-12">
              {[
                { n: '1984', l: 'Established' },
                { n: '200+', l: 'Acres Campus' },
                { n: '7+', l: 'UG Programs' },
                { n: '40+', l: 'Years Legacy' },
              ].map(s => (
                <div key={s.l} className="text-center">
                  <div className="text-3xl font-bold text-[#f0b429] font-serif">{s.n}</div>
                  <div className="text-gray-300 text-sm mt-1">{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
        {/* Bottom wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 40" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 40L1440 40L1440 0C1200 30 960 40 720 30C480 20 240 0 0 20L0 40Z" fill="#f8fafc"/>
          </svg>
        </div>
      </div>

      {/* Cards Section */}
      <div className="page-container -mt-2">
        <div className="text-center mb-10">
          <p className="text-gray-500 text-lg">Choose a section to explore</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6 xl:gap-8">
          {cards.map((card, idx) => (
            <button
              key={card.id}
              id={`about-card-${card.id}`}
              onClick={() => navigate(card.route)}
              className="group relative bg-white rounded-2xl shadow-lg overflow-hidden text-left border border-gray-100
                         transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl focus:outline-none focus:ring-4 focus:ring-blue-300"
            >
              {/* Gradient Header */}
              <div className={`bg-gradient-to-br ${card.gradient} p-6 pb-10 relative overflow-hidden`}>
                {/* Background pattern */}
                <div className="absolute inset-0 opacity-5"
                  style={{
                    backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)',
                    backgroundSize: '20px 20px',
                  }}
                />
                <div className="relative flex items-start justify-between">
                  <div>
                    {card.image ? (
                      <img src={card.image} alt={card.title} className="w-16 h-16 rounded-full object-cover object-top border-2 border-white/50" />
                    ) : (
                      <span className="text-5xl">{card.icon}</span>
                    )}
                    <h2 className="text-white text-2xl font-bold font-serif mt-3">{card.title}</h2>
                    <p className="text-white/70 text-sm">{card.subtitle}</p>
                  </div>
                  <div className="bg-white/10 rounded-full p-2 group-hover:bg-white/20 transition-colors">
                    <svg className="w-5 h-5 text-white group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Stats Pills */}
              <div className="absolute left-6 right-6" style={{ top: 'calc(8rem + 2.5rem - 0.75rem)' }}>
                <div className="flex flex-wrap gap-2">
                  {card.stats.map(stat => (
                    <div key={stat.label} className="bg-white rounded-xl shadow-md px-3 py-1.5 border border-gray-100">
                      <div className="text-xs text-gray-400 leading-none">{stat.label}</div>
                      <div className="text-sm font-bold text-[#0f1e5c] leading-tight">{stat.value}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Description */}
              <div className="px-6 pt-14 pb-6">
                <p className="text-gray-600 text-sm leading-relaxed">{card.description}</p>
                <div className="mt-4 flex items-center gap-1 text-[#0f1e5c] font-semibold text-sm group-hover:gap-2 transition-all">
                  Explore
                  <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
                {/* Gold accent line */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#f0b429] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left rounded-b-2xl" />
              </div>
            </button>
          ))}
        </div>

        {/* Anna University affiliation note */}
        <div className="mt-12 bg-white border border-gray-200 rounded-2xl p-6 flex flex-col sm:flex-row items-center gap-4 shadow-sm">
          <div className="text-4xl">🎓</div>
          <div>
            <div className="font-bold text-[#0f1e5c] text-lg">Affiliated to Anna University, Chennai</div>
            <div className="text-gray-500 text-sm mt-1">
              GCE Erode also serves as the Zonal Headquarters for Zone-XI (Erode Zone) of Anna University, 
              monitoring engineering colleges in Erode, Namakkal, Tiruppur and Salem districts.
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
