import { Calendar } from 'lucide-react'

function TugasCard({ data }) {
  // Tentukan warna border kiri berdasarkan status tugas
  const getStrokeColor = (status) => {
    if (status === "Belum") return "border-l-amber-500"
    if (status === "Selesai") return "border-l-emerald-500"
    return "border-l-red-500" // Untuk status Gagal
  }

  return (
    <div className={`bg-slate-800/40 border border-slate-700/50 border-l-4 ${getStrokeColor(data.status)} p-4 rounded-r-2xl rounded-l-md flex items-center justify-between shadow-sm hover:bg-slate-800/70 transition-all cursor-pointer transform active:scale-[0.99]`}>
      <div className="space-y-1 pr-2 flex-1">
        {/* Nama Mapel */}
        <span className="text-[9px] font-bold text-slate-400 bg-slate-800 px-2 py-0.5 rounded border border-slate-700 w-max block">
          {data.mapel}
        </span>
        {/* Judul Tugas */}
        <h3 className="text-xs font-bold text-white tracking-tight leading-snug">{data.judul}</h3>
        {/* Tanggal Dibuat (Samar/Kecil) */}
        <div className="flex items-center gap-1 text-[9px] text-slate-500 font-medium">
          <Calendar size={10} />
          <span>Dibuat: {data.tglBuat}</span>
        </div>
      </div>

      {/* Tanggal Deadline (Besar & Mencolok) */}
      <div className="text-right bg-slate-950/40 border border-slate-800/80 p-2 rounded-xl min-w-[75px] shadow-inner">
        <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest block mb-0.5">DEADLINE</span>
        <span className="text-xs font-black text-cyan-400 block tracking-tight">{data.deadline.split(' ')[0]}</span>
        <span className="text-[9px] font-bold text-slate-300 block leading-none">{data.deadline.split(' ').slice(1).join(' ')}</span>
      </div>
    </div>
  )
}

export default TugasCard