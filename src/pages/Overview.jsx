import { useNavigate } from 'react-router-dom'

const milestones = [
  { year: '1984', event: 'Established as Institute of Road Transport Technology (IRTT) under IRT, Taramani, Chennai.' },
  { year: '1986', event: 'Electronics & Communication Engineering branch started with an intake of 30 students.' },
  { year: '1990', event: 'Transportation Engineering renamed as Civil Engineering.' },
  { year: '1994', event: 'Electrical & Electronics Engineering branch introduced.' },
  { year: '1995', event: 'Computer Technology & Informatics renamed as Computer Science & Engineering.' },
  { year: '2002', event: 'Information Technology branch started with an intake of 30 students.' },
  { year: '2003', event: 'Post Graduate course M.E. (Structural Engineering) started.' },
  { year: '2021', event: 'College transferred to Directorate of Technical Education (DoTE) and renamed as Government College of Engineering, Erode.' },
  { year: '2025', event: 'New course Computer Science & Engineering (Data Science) started with intake of 60 students.' },
]

const ugPrograms = [
  { name: 'Automobile Engineering', intake: 60 },
  { name: 'Computer Science & Engineering', intake: 60 },
  { name: 'Civil Engineering', intake: 60 },
  { name: 'Mechanical Engineering', intake: 60 },
  { name: 'Electronics & Communication Engg.', intake: 60 },
  { name: 'Electrical & Electronics Engg.', intake: 60 },
  { name: 'Information Technology', intake: 60 },
  { name: 'CS & Engineering (Data Science)', intake: 60 },
]

const pgPrograms = [
  { name: 'M.E. Structural Engineering', intake: 30 },
  { name: 'M.E. Computer Science', intake: 24 },
  { name: 'M.E. Automobile Engineering', intake: 24 },
]

export default function Overview() {
  const navigate = useNavigate()

  return (
    <div className="page-enter">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#0f1e5c] to-[#1e3a8a] py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <button onClick={() => navigate('/about')} className="back-btn text-gray-300 hover:text-white mb-4">
            ← Back to About Us
          </button>
          <div className="inline-block bg-[#f0b429]/20 border border-[#f0b429]/40 rounded-full px-4 py-1 text-[#f0b429] text-sm font-medium mb-3">
            🏛️ College Overview
          </div>
          <h1 className="section-title text-white text-4xl md:text-5xl">Overview of the College</h1>
          <p className="text-gray-300 mt-2 max-w-2xl">
            A premier government engineering institution with over four decades of excellence in technical education.
          </p>
        </div>
      </div>

      <div className="page-container">
        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12 -mt-6">
          {[
            { icon: '📅', label: 'Established', value: '1984' },
            { icon: '🌿', label: 'Campus Area', value: '200 Acres' },
            { icon: '🎓', label: 'Annual Intake', value: '420+' },
            { icon: '🏛️', label: 'Affiliated To', value: 'Anna University' },
          ].map(s => (
            <div key={s.label} className="bg-white rounded-xl shadow-lg p-4 text-center border-t-4 border-[#f0b429]">
              <div className="text-3xl mb-1">{s.icon}</div>
              <div className="text-xl font-bold text-[#0f1e5c]">{s.value}</div>
              <div className="text-gray-500 text-sm">{s.label}</div>
            </div>
          ))}
        </div>

        {/* About Section */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-2xl">📜</span>
              <h2 className="text-xl font-bold text-[#0f1e5c] font-serif">History & Foundation</h2>
            </div>
            <p className="text-gray-600 text-sm leading-relaxed mb-4">
              The Institute commenced operations on <strong>10th October 1984</strong> as an Automobile Research-oriented 
              Institution under the aegis of the Institute of Road Transport (IRT), Taramani, Chennai, and the State 
              Transport Undertakings (STUs), as per G.O. Ms. No. 479 issued by the Department of Science and Technology 
              on 26th April 1984.
            </p>
            <p className="text-gray-600 text-sm leading-relaxed">
              Established with the noble vision of delivering quality engineering education to the underprivileged and 
              economically weaker sections of society, the Institute is unique in its mission and foundation. In <strong>2021</strong>, 
              it was renamed as <strong>Government College of Engineering, Erode (GCEE)</strong>.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-2xl">🌿</span>
              <h2 className="text-xl font-bold text-[#0f1e5c] font-serif">Campus Environment</h2>
            </div>
            <p className="text-gray-600 text-sm leading-relaxed mb-4">
              The Institute is located on a <strong>sprawling lush green campus of 200 acres</strong> between Chithode and 
              Bhavani in Erode district. The serene environment fosters academic learning and personal growth.
            </p>
            <p className="text-gray-600 text-sm leading-relaxed">
              GCEE functions as the <strong>Zonal Headquarters for Zone-XI (Erode Zone)</strong> of Anna University, 
              monitoring engineering colleges in Erode, Namakkal, Tiruppur, and Salem districts.
            </p>
            <div className="mt-4 bg-[#f0b429]/10 rounded-lg p-3 border border-[#f0b429]/30">
              <div className="text-sm font-semibold text-[#0f1e5c]">📍 NH-81, Chithode–Bhavani Road, Erode – 638 316</div>
            </div>
          </div>
        </div>

        {/* Mission & Vision */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          <div className="bg-gradient-to-br from-[#0f1e5c] to-[#1e3a8a] rounded-2xl p-6 text-white">
            <div className="text-3xl mb-3">🎯</div>
            <h2 className="text-xl font-bold font-serif mb-3 text-[#f0b429]">Our Mission</h2>
            <p className="text-gray-200 text-sm leading-relaxed">
              To provide quality technical education to the underprivileged and economically weaker sections of society, 
              fostering academic excellence and innovation that contributes to the development of the nation.
            </p>
          </div>
          <div className="bg-gradient-to-br from-[#1e4620] to-[#16a34a] rounded-2xl p-6 text-white">
            <div className="text-3xl mb-3">🔭</div>
            <h2 className="text-xl font-bold font-serif mb-3 text-[#f0b429]">Our Vision</h2>
            <p className="text-gray-200 text-sm leading-relaxed">
              To be a globally recognized institution nurturing competent engineers and researchers who demonstrate 
              technical expertise, ethical values, and social responsibility in their professional careers.
            </p>
          </div>
        </div>

        {/* Programs Offered */}
        <div className="mb-12">
          <h2 className="section-title text-2xl mb-1">Programs Offered</h2>
          <div className="section-divider" />
          <div className="grid md:grid-cols-2 gap-6">
            {/* UG */}
            <div className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden">
              <div className="bg-[#0f1e5c] py-3 px-5">
                <h3 className="text-white font-bold font-serif">📚 Undergraduate Programs (B.E.)</h3>
              </div>
              <div className="divide-y divide-gray-50">
                {ugPrograms.map((p, i) => (
                  <div key={i} className="flex items-center justify-between px-5 py-3 hover:bg-gray-50 transition-colors">
                    <span className="text-sm text-gray-700">{p.name}</span>
                    <span className="text-xs font-semibold bg-[#f0b429]/20 text-[#0f1e5c] px-2 py-1 rounded-full">
                      {p.intake} seats
                    </span>
                  </div>
                ))}
              </div>
            </div>
            {/* PG */}
            <div className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden">
              <div className="bg-[#0f1e5c] py-3 px-5">
                <h3 className="text-white font-bold font-serif">🎓 Postgraduate Programs (M.E.)</h3>
              </div>
              <div className="divide-y divide-gray-50">
                {pgPrograms.map((p, i) => (
                  <div key={i} className="flex items-center justify-between px-5 py-3 hover:bg-gray-50 transition-colors">
                    <span className="text-sm text-gray-700">{p.name}</span>
                    <span className="text-xs font-semibold bg-[#f0b429]/20 text-[#0f1e5c] px-2 py-1 rounded-full">
                      {p.intake} seats
                    </span>
                  </div>
                ))}
              </div>
              {/* Lateral Entry note */}
              <div className="px-5 py-4 bg-blue-50 border-t border-blue-100">
                <p className="text-xs text-blue-700">
                  ℹ️ 20% of sanctioned intake in each branch is admitted in the 2nd year through Lateral Entry Scheme.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Timeline */}
        <div className="mb-8">
          <h2 className="section-title text-2xl mb-1">Historical Milestones</h2>
          <div className="section-divider" />
          <div className="relative">
            {/* vertical line */}
            <div className="absolute left-[22px] top-0 bottom-0 w-0.5 bg-[#e2e8f0]" />
            <div className="space-y-4">
              {milestones.map((m, i) => (
                <div key={i} className="flex items-start gap-4 group">
                  <div className="relative z-10 flex-shrink-0 w-11 h-11 bg-[#0f1e5c] rounded-full flex items-center justify-center shadow-md group-hover:bg-[#f0b429] transition-colors">
                    <span className="text-white text-xs font-bold group-hover:text-[#0f1e5c] transition-colors">{m.year.slice(2)}</span>
                  </div>
                  <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 flex-grow hover:shadow-md transition-shadow">
                    <div className="text-[#f0b429] font-bold text-sm mb-1">{m.year}</div>
                    <div className="text-gray-700 text-sm">{m.event}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
