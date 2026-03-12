import { useNavigate } from 'react-router-dom'

const feeData = [
  { desc: 'B.E./B.Tech College Fees (Per Year)', y1: '9830', y2: '6630', y3: '6630', y4: '6630' },
  { desc: 'M.E., College Fees (Per Year)', y1: '11450', y2: '7730', y3: '-', y4: '-' },
  { desc: 'B.E./M.E., Hostel Fees (per Year)', y1: '12650', y2: '7450', y3: '7450', y4: '7450' },
  { desc: 'Mess Bill (Approx. per month)', y1: '3000', y2: '3000', y3: '3000', y4: '3000' },
]

export default function Fees() {
  const navigate = useNavigate()

  return (
    <div className="page-enter">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#5c1a1a] to-[#dc2626] py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <button onClick={() => navigate('/about')} className="back-btn text-gray-300 hover:text-white mb-4">
            ← Back to About Us
          </button>
          <div className="inline-block bg-white/10 border border-white/20 rounded-full px-4 py-1 text-[#f0b429] text-sm font-medium mb-3">
            💰 Fee Structure - 2025-2026
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white font-serif">Fees Details</h1>
          <p className="text-gray-200 mt-2">Official fee schedule for UG, PG and Hostel facilities</p>
        </div>
      </div>

      <div className="page-container -mt-4">
        
        {/* Fees Table Card */}
        <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden mb-12">
          {/* Table Header */}
          <div className="bg-[#0f1e5c] p-6 sm:p-8 text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#f0b429] opacity-10 rounded-full blur-2xl transform translate-x-1/2 -translate-y-1/2" />
            <h2 className="text-white text-3xl font-bold font-serif mb-2 relative z-10">FEES DETAILS</h2>
            <div className="inline-block bg-white/10 text-[#f0b429] text-sm px-4 py-1.5 rounded-full font-medium relative z-10 border border-white/20">
              Academic Year 2025-2026 (Amount in Rupees)
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[700px]">
              <thead>
                <tr className="bg-gray-50/80 border-b border-gray-200">
                  <th className="p-5 font-bold text-[#0f1e5c] text-base uppercase tracking-wider">Description</th>
                  <th className="p-5 font-bold text-[#0f1e5c] text-center border-l border-gray-200">First Year</th>
                  <th className="p-5 font-bold text-[#0f1e5c] text-center border-l border-gray-200">Second Year</th>
                  <th className="p-5 font-bold text-[#0f1e5c] text-center border-l border-gray-200">Third Year</th>
                  <th className="p-5 font-bold text-[#0f1e5c] text-center border-l border-gray-200">Final Year</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {feeData.map((row, i) => (
                  <tr key={i} className="hover:bg-[#f0f4ff] transition-colors group">
                    <td className="p-5 font-semibold text-gray-800">{row.desc}</td>
                    <td className="p-5 text-center font-bold text-blue-700 bg-gray-50/30 group-hover:bg-transparent border-l border-gray-100">
                      {row.y1 !== '-' ? `₹${row.y1}` : '-'}
                    </td>
                    <td className="p-5 text-center font-bold text-gray-700 border-l border-gray-100">
                      {row.y2 !== '-' ? `₹${row.y2}` : '-'}
                    </td>
                    <td className="p-5 text-center font-bold text-gray-700 border-l border-gray-100">
                      {row.y3 !== '-' ? `₹${row.y3}` : '-'}
                    </td>
                    <td className="p-5 text-center font-bold text-gray-700 border-l border-gray-100">
                      {row.y4 !== '-' ? `₹${row.y4}` : '-'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          <div className="bg-gray-50 px-6 py-4 flex flex-col sm:flex-row items-center justify-between border-t border-gray-200">
            <div className="flex items-center gap-2 mb-2 sm:mb-0">
              <span className="text-xl">⚠️</span>
              <span className="text-sm font-medium text-gray-700">
                <span className="text-red-600 font-bold">Note:</span> University Exam Fees Extra.
              </span>
            </div>
          </div>
        </div>

        {/* Enquiry Setup */}
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          <div className="bg-[#eef2ff] rounded-2xl p-6 border border-[#c7d2fe] shadow-sm flex items-start gap-4">
            <div className="w-12 h-12 bg-[#1e3a8a] text-white rounded-full flex items-center justify-center flex-shrink-0 text-2xl shadow-md">
              📞
            </div>
            <div>
              <h3 className="text-[#0f1e5c] font-bold text-lg mb-2">College Admission Enquiry</h3>
              <div className="space-y-1">
                <p className="text-[#1e3a8a] font-medium text-sm hover:underline cursor-pointer">98425 65567</p>
                <p className="text-[#1e3a8a] font-medium text-sm hover:underline cursor-pointer">94430 62445</p>
                <p className="text-[#1e3a8a] font-medium text-sm hover:underline cursor-pointer">0424-2533579</p>
              </div>
            </div>
          </div>

          <div className="bg-[#fffbeb] rounded-2xl p-6 border border-[#fde68a] shadow-sm flex items-start gap-4">
            <div className="w-12 h-12 bg-[#f0b429] text-[#0f1e5c] rounded-full flex items-center justify-center flex-shrink-0 text-2xl shadow-md">
              🎓
            </div>
            <div>
              <h3 className="text-[#0f1e5c] font-bold text-lg mb-2">TNEA - 2025 (Counselling)</h3>
              <p className="text-gray-500 text-xs mb-3">Reach out for any counseling queries regarding admissions.</p>
              <div className="space-y-1 bg-white/60 p-3 rounded-lg border border-[#fde68a]/50">
                <p className="text-[#92400e] font-bold text-sm">94425 83005</p>
                <p className="text-[#92400e] font-bold text-sm">94864 29500</p>
              </div>
            </div>
          </div>
        </div>

        {/* Official Letter Head Image */}
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-4 mb-6 justify-center">
            <div className="h-0.5 w-12 bg-gray-300" />
            <h3 className="text-2xl font-bold font-serif text-[#0f1e5c]">Official Document</h3>
            <div className="h-0.5 w-12 bg-gray-300" />
          </div>
          
          <div className="bg-white p-2 rounded-2xl shadow-xl border border-gray-200">
            <img 
              src="/fees-doc-2025.png" 
              alt="Official GCE Erode 2025-2026 Fees Document" 
              className="w-full h-auto rounded-xl"
            />
          </div>
        </div>

      </div>
    </div>
  )
}
