import React from 'react'
import { Sparkles, CheckCircle } from 'lucide-react'

function Progress({ theme, tugasList, totalTugas, persentaseKelar }) {
  return (
    <div className="space-y-6 animate-fadeIn text-left">
      {/* HEADER PAGES */}
      <div className="flex items-center gap-2 border-b border-slate-700/30 pb-4">
        <div className="p-2 bg-indigo-500/10 text-indigo-400 rounded-xl">
          <Sparkles size={16} />
        </div>
        <div>
          <span className="text-[9px] font-black text-indigo-400 uppercase tracking-widest block">Analisis Belajar</span>
          <h2 className={`text-base font-black ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>Statistik Progress</h2>
        </div>
      </div>

      {/* CARDS STATS ATAS */}
      <div className="grid grid-cols-2 gap-3">
        <div className={`p-4 rounded-2xl border shadow-sm ${theme === 'dark' ? 'bg-slate-800/30 border-slate-700/40' : 'bg-slate-50 border-slate-200'}`}>
          <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block">Efisiensi Belajar</span>
          <span className={`text-xl font-black block mt-1 ${theme === 'dark' ? 'text-emerald-400' : 'text-emerald-600'}`}>{persentaseKelar}%</span>
          <span className="text-[9px] text-slate-400 font-medium block mt-0.5">Tugas terselesaikan</span>
        </div>

        <div className={`p-4 rounded-2xl border shadow-sm ${theme === 'dark' ? 'bg-slate-800/30 border-slate-700/40' : 'bg-slate-50 border-slate-200'}`}>
          <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block">Rasio Terlewat</span>
          <span className={`text-xl font-black block mt-1 ${tugasList.filter(t => t.status === "Gagal").length > 0 ? 'text-rose-500' : 'text-slate-400'}`}>
            {totalTugas > 0 ? Math.round((tugasList.filter(t => t.status === "Gagal").length / totalTugas) * 100) : 0}%
          </span>
          <span className="text-[9px] text-slate-400 font-medium block mt-0.5">Batas waktu terlampaui</span>
        </div>
      </div>

      {/* GRAFIK MINGGUAN */}
      <div className={`p-4 rounded-[24px] border shadow-sm ${theme === 'dark' ? 'bg-slate-800/20 border-slate-700/40' : 'bg-slate-50 border-slate-200'}`}>
        <div className="mb-4">
          <h3 className={`text-xs font-black uppercase tracking-wider ${theme === 'dark' ? 'text-slate-300' : 'text-slate-700'}`}>Aktivitas Mingguan</h3>
          <p className="text-[10px] text-slate-400">Jumlah tugas kelar per hari</p>
        </div>

        <div className="flex items-end justify-between h-24 pt-4 px-2 border-b border-slate-700/30">
          {[
            { hari: 'Sen', tinggi: 'h-8', kelar: 1 },
            { hari: 'Sel', tinggi: 'h-3', kelar: 0 },
            { hari: 'Rab', tinggi: 'h-16', kelar: 2 },
            { hari: 'Kam', tinggi: 'h-8', kelar: 1 },
            { hari: 'Jum', tinggi: 'h-3', kelar: 0 },
            { hari: 'Sab', tinggi: 'h-3', kelar: 0 },
            { hari: 'Min', tinggi: 'h-3', kelar: 0 }
          ].map((item, idx) => (
            <div key={idx} className="flex flex-col items-center gap-2 group cursor-pointer">
              <div className="relative flex flex-col items-center">
                <span className="absolute -top-6 bg-slate-950 text-white text-[8px] font-bold px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-md whitespace-nowrap">
                  {item.kelar} PR
                </span>
                <div className={`w-6 ${item.tinggi || 'h-3'} rounded-t-lg bg-gradient-to-t from-indigo-600 to-blue-500 transition-all duration-500 group-hover:from-indigo-500 group-hover:to-cyan-400 shadow-[0_4px_12px_rgba(79,70,229,0.2)]`} />
              </div>
              <span className="text-[9px] font-bold text-slate-400 uppercase">{item.hari}</span>
            </div>
          ))}
        </div>
      </div>

      {/* BANNER EVALUASI */}
      <div className={`p-4 rounded-2xl border flex items-start gap-3 ${persentaseKelar >= 75 ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' : 'bg-amber-500/10 border-amber-500/20 text-amber-400'}`}>
        <div className={`p-2 rounded-xl shrink-0 ${persentaseKelar >= 75 ? 'bg-emerald-500/10' : 'bg-amber-500/10'}`}>
          <CheckCircle size={16} />
        </div>
        <div>
          <h4 className={`text-xs font-black ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>
            {persentaseKelar >= 75 ? 'Status: Sangat Produktif! 🔥' : 'Status: Perlu Fokus Ekstra! 📉'}
          </h4>
          <p className={`text-[10px] mt-1 leading-relaxed ${theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>
            {persentaseKelar >= 75 
              ? 'Pertahankan ritme belajarmu! Sebagian besar agenda minggu ini berhasil diselesaikan dengan eksekusi yang rapi.' 
              : 'Ada beberapa agenda yang mendekati deadline atau terlewat. Coba cicil tugasmu 15 menit setiap malam ya.'}
          </p>
        </div>
      </div>
    </div>
  )
}

export default Progress