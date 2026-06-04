import { X } from 'lucide-react'

function FormTugas({ onClose }) {
  return (
    <div className="absolute inset-x-0 bottom-0 top-12 bg-slate-900 border-t border-slate-700/60 backdrop-blur-xl z-[120] rounded-t-[36px] shadow-[0_-20px_50px_rgba(0,0,0,0.5)] p-6 overflow-y-auto flex flex-col">
      {/* Handle Bar Slide Atas */}
      <div className="w-12 h-1 bg-slate-700 rounded-full mx-auto mb-5 shrink-0" />
      
      {/* Header Form */}
      <div className="flex justify-between items-center mb-6 shrink-0">
        <div>
          <span className="text-[9px] font-black text-cyan-400 tracking-widest uppercase">Workspace</span>
          <h1 className="text-lg font-extrabold text-white tracking-tight">Buat Tugas Baru</h1>
        </div>
        <button
          onClick={onClose}
          className="p-2 bg-slate-800 text-slate-400 rounded-full hover:bg-slate-700 border border-slate-700 transition-all"
        >
          <X size={16} />
        </button>
      </div>

      {/* Input Fields */}
      <div className="space-y-4 flex-1 text-slate-300">
        <div>
          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5 ml-1">Judul Tugas</label>
          <input
            type="text"
            placeholder="Misal: Catat rumus kimia hal 12"
            className="w-full bg-slate-800/80 border border-slate-700 p-3.5 rounded-2xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all placeholder:text-slate-500 text-white"
          />
        </div>

        <div>
          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5 ml-1">Deskripsi Detail</label>
          <textarea
            placeholder="Buku paket halaman 20 nomor 1 sampai 5..."
            className="w-full bg-slate-800/80 border border-slate-700 p-3.5 rounded-2xl h-20 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all resize-none placeholder:text-slate-500 text-white"
          />
        </div>

        <div>
          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5 ml-1">Mata Pelajaran</label>
          <input
            type="text"
            placeholder="Ketik nama mapel..."
            className="w-full bg-slate-800/80 border border-slate-700 p-3.5 rounded-2xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all placeholder:text-slate-500 text-white"
          />
        </div>

        <div>
          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5 ml-1">Batas Waktu (Deadline)</label>
          <input
            type="date"
            className="w-full bg-slate-800/80 border border-slate-700 p-3.5 rounded-2xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all text-slate-300"
          />
        </div>

        <div className="pt-3">
          <button className="w-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 hover:opacity-90 text-white py-4 rounded-2xl font-black text-xs shadow-lg shadow-purple-500/20 transition-all transform active:scale-95 tracking-wider uppercase">
            🚀 Simpan Tugas Agenda
          </button>
        </div>
      </div>
    </div>
  )
}

export default FormTugas