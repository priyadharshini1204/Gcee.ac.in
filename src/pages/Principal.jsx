import { useNavigate } from 'react-router-dom'

export default function Principal() {
  const navigate = useNavigate()

  return (
    <div className="page-enter">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#1a3c6e] to-[#2563eb] py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <button onClick={() => navigate('/about')} className="back-btn text-gray-300 hover:text-white mb-4">
            ← Back to About Us
          </button>
          <div className="inline-block bg-white/10 border border-white/20 rounded-full px-4 py-1 text-[#f0b429] text-sm font-medium mb-3">
            👩‍🏫 Leadership
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white font-serif">Principal</h1>
          <p className="text-gray-300 mt-2">Meet the visionary leader of GCE Erode</p>
        </div>
      </div>

      <div className="page-container">
        {/* Principal Profile Card */}
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden mb-10 border border-gray-100 -mt-4">
          <div className="flex flex-col md:flex-row">
            {/* Photo Side */}
            <div className="md:w-80 flex-shrink-0 bg-gradient-to-b from-[#1a3c6e] to-[#0f1e5c] flex flex-col items-center justify-center py-12 px-8">
              <div className="relative">
                <div className="w-44 h-44 rounded-full ring-4 ring-[#f0b429] ring-offset-4 ring-offset-[#1a3c6e] overflow-hidden bg-gray-200 flex items-center justify-center shadow-2xl">
                <img
                    src="/principal.png"
                    alt="Dr. Saradha - Principal GCEE"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="absolute -bottom-1 -right-1 bg-[#f0b429] rounded-full p-2 shadow-lg">
                  <svg className="w-5 h-5 text-[#0f1e5c]" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                  </svg>
                </div>
              </div>
              <h2 className="text-white text-2xl font-bold font-serif mt-5 text-center">Dr. Saradha</h2>
              <p className="text-[#f0b429] text-sm font-medium mt-1">Principal, GCE Erode</p>

              {/* Contact Info */}
              <div className="mt-6 space-y-2 w-full">
                <div className="flex items-center gap-2 bg-white/10 rounded-lg px-3 py-2">
                  <span className="text-lg">📞</span>
                  <span className="text-gray-200 text-xs">+91-0424-2533579</span>
                </div>
                <div className="flex items-center gap-2 bg-white/10 rounded-lg px-3 py-2">
                  <span className="text-lg">📧</span>
                  <span className="text-gray-200 text-xs break-all">gceeprincipal@gmail.com</span>
                </div>
              </div>
            </div>

            {/* Info Side */}
            <div className="flex-1 p-8">
              {/* Badge Chips */}
              <div className="flex flex-wrap gap-2 mb-6">
                {[
                  { label: 'Qualification: M.E., Ph.D', icon: '🎓' },
                  { label: '34 Years Experience', icon: '⭐' },
                  { label: 'Semantic Web', icon: '🌐' },
                  { label: 'Neural Networks', icon: '🧠' },
                ].map(b => (
                  <span key={b.label} className="inline-flex items-center gap-1 bg-[#f0f4ff] text-[#0f1e5c] text-xs font-semibold px-3 py-1.5 rounded-full border border-[#c7d2fe]">
                    {b.icon} {b.label}
                  </span>
                ))}
              </div>

              {/* Details Grid */}
              <div className="grid sm:grid-cols-2 gap-4 mb-6">
                {[
                  { label: 'Full Name', value: 'Dr. Saradha' },
                  { label: 'Designation', value: 'Principal' },
                  { label: 'Qualification', value: 'M.E., Ph.D' },
                  { label: 'Experience', value: '34 Years' },
                  { label: 'Specialization', value: 'Semantic Web, Neural Networks' },
                  { label: 'Institution', value: 'GCE Erode (IRTT)' },
                ].map(d => (
                  <div key={d.label} className="bg-gray-50 rounded-xl p-4 border border-gray-100">
                    <div className="text-xs text-gray-400 uppercase tracking-wide mb-1">{d.label}</div>
                    <div className="text-[#0f1e5c] font-semibold text-sm">{d.value}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Principal's Message */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8 mb-10">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-1 h-8 bg-[#f0b429] rounded-full" />
            <h2 className="text-2xl font-bold text-[#0f1e5c] font-serif">Principal's Message</h2>
          </div>

          {/* Quote decoration */}
          <div className="relative">
            <div className="text-[8rem] leading-none text-[#f0b429]/20 font-serif absolute -top-4 -left-2 select-none">"</div>
            <div className="relative z-10 pl-4">
              <p className="text-gray-600 leading-relaxed mb-4">
                Welcome to Government College of Engineering, Erode — an institution driven by the spirit of excellence, 
                inclusivity, and innovation. Since our humble beginnings in 1984, we have grown from a specialized 
                automobile research institution to a comprehensive engineering college serving thousands of students 
                across diverse disciplines.
              </p>
              <p className="text-gray-600 leading-relaxed mb-4">
                Our college has always stood for providing quality technical education to all sections of society, 
                especially the underprivileged and economically weaker sections. This founding principle continues 
                to guide everything we do — from curriculum design to student mentoring.
              </p>
              <p className="text-gray-600 leading-relaxed mb-4">
                We are committed to nurturing not just technically competent engineers, but responsible and ethical 
                citizens who contribute meaningfully to society. Our dedicated faculty, modern infrastructure, and 
                vibrant campus life create the perfect environment for holistic development.
              </p>
              <p className="text-gray-600 leading-relaxed">
                I invite you to explore our institution, engage with our programs, and be part of our journey 
                towards academic excellence and innovation. Together, we shall shape the future.
              </p>
              <div className="mt-6 flex items-center gap-4">
                <div className="w-14 h-0.5 bg-[#f0b429]" />
                <div>
                  <div className="font-bold text-[#0f1e5c]">Dr. Saradha</div>
                  <div className="text-gray-400 text-sm">Principal, GCE Erode</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Leadership Values */}
        <div>
          <h2 className="section-title text-2xl mb-1">Leadership Philosophy</h2>
          <div className="section-divider" />
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: '🌟', title: 'Excellence', desc: 'Committed to the highest standards of academic and research quality.' },
              { icon: '🤝', title: 'Inclusivity', desc: 'Ensuring education is accessible to students from all backgrounds.' },
              { icon: '💡', title: 'Innovation', desc: 'Encouraging creative thinking and cutting-edge research.' },
              { icon: '🌱', title: 'Growth', desc: "Fostering each student's personal and professional development." },
            ].map(v => (
              <div key={v.title} className="bg-white rounded-2xl shadow-md border border-gray-100 p-5 hover:shadow-lg hover:-translate-y-1 transition-all duration-200">
                <div className="text-4xl mb-3">{v.icon}</div>
                <h3 className="font-bold text-[#0f1e5c] mb-2">{v.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
