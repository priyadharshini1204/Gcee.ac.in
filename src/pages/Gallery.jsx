import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const galleryImages = [
  {
    src: '/gallery-main.png',
    fallback: 'https://picsum.photos/seed/gcee-campus/600/400',
    category: 'Campus',
    title: 'Main Campus Building',
    desc: 'The beautiful main block of Government College of Engineering, Erode at night',
  },
  {
    src: '/gallery-auditorium.png',
    fallback: 'https://picsum.photos/seed/gcee-auditorium/600/400',
    category: 'Infrastructure',
    title: 'Auditorium',
    desc: 'The spacious Kalaiarangam auditorium for college events and functions',
  },
  {
    src: '/gallery-chemlab.png',
    fallback: 'https://picsum.photos/seed/gcee-lab/600/400',
    category: 'Labs',
    title: 'Chemistry Laboratory',
    desc: 'Students actively engaging in practical experiments in the Chemistry lab',
  },
  {
    src: '/gallery-complab.png',
    fallback: '/gallery-complab.png',
    category: 'Labs',
    title: 'Computer Laboratory',
    desc: 'State-of-the-art computing facilities for students',
  },
  {
    src: '/gallery-temple.png',
    fallback: '/gallery-temple.png',
    category: 'Campus',
    title: 'Campus Temple',
    desc: 'The serene temple located within the college premises',
  },
  {
    src: 'https://www.gcee.ac.in/newsdesk/1998Batch_SJMeet.jpeg',
    fallback: 'https://picsum.photos/seed/gcee-alumni/600/400',
    category: 'Events',
    title: '1998 Batch Alumni Silver Jubilee Meet',
    desc: 'Alumni reuniting to celebrate their silver jubilee at GCEE',
  },
  {
    src: 'https://www.gcee.ac.in/newsdesk/1996Batch_SJMeet.jpg',
    fallback: 'https://picsum.photos/seed/gcee-event1/600/400',
    category: 'Events',
    title: '1996 Batch Alumni Silver Jubilee Meet',
    desc: 'Celebrating 25 years of the 1996 batch at GCE Erode',
  },
  {
    src: 'https://www.gcee.ac.in/newsdesk/1997Batch_SJMeet.jpg',
    fallback: 'https://picsum.photos/seed/gcee-event2/600/400',
    category: 'Events',
    title: '1997 Batch Alumni Silver Jubilee Meet',
    desc: 'Alumni from the 1997 batch gathering on campus',
  },
  {
    src: 'https://picsum.photos/seed/gcee-sports/600/400',
    fallback: 'https://picsum.photos/seed/gcee-sports/600/400',
    category: 'Student Activities',
    title: 'Sports & Athletics',
    desc: 'Students participating in inter-collegiate sports competitions',
  },
  {
    src: 'https://picsum.photos/seed/gcee-workshop/600/400',
    fallback: 'https://picsum.photos/seed/gcee-workshop/600/400',
    category: 'Labs',
    title: 'Mechanical Workshop',
    desc: 'Hands-on learning in the mechanical engineering workshop',
  },
  {
    src: 'https://picsum.photos/seed/gcee-auditorium/600/400',
    fallback: 'https://picsum.photos/seed/gcee-auditorium/600/400',
    category: 'Infrastructure',
    title: 'Auditorium',
    desc: 'Fully equipped auditorium for seminars and cultural events',
  },
  {
    src: 'https://picsum.photos/seed/gcee-hostel/600/400',
    fallback: 'https://picsum.photos/seed/gcee-hostel/600/400',
    category: 'Campus',
    title: 'Student Hostel',
    desc: 'Comfortable hostel facilities for outstation students',
  },
  {
    src: 'https://picsum.photos/seed/gcee-innovation/600/400',
    fallback: 'https://picsum.photos/seed/gcee-innovation/600/400',
    category: 'Labs',
    title: 'Pre-Incubation Centre',
    desc: 'Innovation and entrepreneurship hub for student startups',
  },
  {
    src: 'https://picsum.photos/seed/gcee-nss/600/400',
    fallback: 'https://picsum.photos/seed/gcee-nss/600/400',
    category: 'Student Activities',
    title: 'NSS Activities',
    desc: 'Students contributing to community service through NSS',
  },
]

const categories = ['All', 'Campus', 'Labs', 'Infrastructure', 'Events', 'Student Activities']

export default function Gallery() {
  const navigate = useNavigate()
  const [activeCategory, setActiveCategory] = useState('All')
  const [selectedImg, setSelectedImg] = useState(null)

  const filtered = activeCategory === 'All'
    ? galleryImages
    : galleryImages.filter(img => img.category === activeCategory)

  return (
    <div className="page-enter">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#1e4620] to-[#15803d] py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <button onClick={() => navigate('/about')} className="back-btn text-gray-300 hover:text-white mb-4">
            ← Back to About Us
          </button>
          <div className="inline-block bg-white/10 border border-white/20 rounded-full px-4 py-1 text-[#f0b429] text-sm font-medium mb-3">
            📸 Visual Journey
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white font-serif">Gallery</h1>
          <p className="text-gray-200 mt-2">A glimpse into life at Government College of Engineering, Erode</p>
        </div>
      </div>

      <div className="page-container">
        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-2 justify-center mb-8">
          {categories.map(cat => (
            <button
              key={cat}
              id={`gallery-filter-${cat.replace(/\s+/g, '-').toLowerCase()}`}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200
                ${activeCategory === cat
                  ? 'bg-[#0f1e5c] text-white shadow-md scale-105'
                  : 'bg-white text-gray-600 border border-gray-200 hover:border-[#0f1e5c] hover:text-[#0f1e5c]'
                }`}
            >
              {cat}
              <span className="ml-1.5 text-xs opacity-70">
                ({cat === 'All' ? galleryImages.length : galleryImages.filter(i => i.category === cat).length})
              </span>
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((img, idx) => (
            <div
              key={idx}
              id={`gallery-img-${idx}`}
              onClick={() => setSelectedImg(img)}
              className="relative group overflow-hidden rounded-2xl shadow-lg cursor-pointer bg-gray-100"
            >
              <img
                src={img.src}
                alt={img.title}
                className="gallery-img w-full h-56 object-cover"
                onError={e => { e.target.src = img.fallback }}
                loading="lazy"
              />
              {/* Category Badge */}
              <div className="absolute top-3 left-3">
                <span className="bg-[#0f1e5c]/80 backdrop-blur-sm text-white text-xs font-medium px-2.5 py-1 rounded-full">
                  {img.category}
                </span>
              </div>
              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0f1e5c]/90 via-[#0f1e5c]/20 to-transparent 
                              opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                <h3 className="text-white font-bold text-sm">{img.title}</h3>
                <p className="text-gray-200 text-xs mt-1 line-clamp-2">{img.desc}</p>
                <div className="mt-2 text-[#f0b429] text-xs font-medium flex items-center gap-1">
                  🔍 Click to enlarge
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Official Link */}
        <div className="mt-10 text-center">
          <a
            href="https://www.gcee.ac.in/irttmedia.php"
            target="_blank"
            rel="noopener noreferrer"
            id="gallery-official-link"
            className="btn-primary inline-flex items-center gap-2"
          >
            <span>🌐</span> View Full Gallery on Official Website
          </a>
        </div>
      </div>

      {/* Lightbox */}
      {selectedImg && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImg(null)}
        >
          <div
            className="relative max-w-4xl w-full max-h-[90vh] bg-[#0f1e5c] rounded-2xl overflow-hidden shadow-2xl"
            onClick={e => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedImg(null)}
              className="absolute top-3 right-3 z-10 bg-white/10 hover:bg-white/20 text-white rounded-full w-8 h-8 flex items-center justify-center transition-colors"
            >
              ✕
            </button>
            <img
              src={selectedImg.src}
              alt={selectedImg.title}
              className="w-full max-h-[70vh] object-contain"
              onError={e => { e.target.src = selectedImg.fallback }}
            />
            <div className="p-4">
              <h3 className="text-[#f0b429] font-bold">{selectedImg.title}</h3>
              <p className="text-gray-300 text-sm mt-1">{selectedImg.desc}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
