import React, { useState } from 'react'
import { Sparkles, Settings, X, Sun, Moon, LogOut } from 'lucide-react'

function Profile({ theme, toggleTheme, totalTugas, tugasSelesai, jumlahMapel }) {
  // State untuk mengontrol pop-up box pengaturan di dalam layar
  const [showSettings, setShowSettings] = useState(false)

  return (
    <div className="space-y-6 animate-fadeIn text-left relative">
      
      {/* HEADER PAGES + TOMBOL SETTING DI KANAN ATAS */}
      <div className="flex items-center justify-between border-b border-slate-700/30 pb-4">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-indigo-500/10 text-indigo-400 rounded-xl">
            <Sparkles size={16} />
          </div>
          <div>
            <span className="text-[9px] font-black text-indigo-400 uppercase tracking-widest block">Pengguna</span>
            <h2 className={`text-base font-black ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>Profil Kamu</h2>
          </div>
        </div>

        {/* Tombol Setting Gear yang Elegan */}
        <button 
          onClick={() => setShowSettings(true)}
          className={`p-2 rounded-xl border transition-all active:scale-95 ${
            theme === 'dark' ? 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700' : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Settings size={16} className="animate-spin-slow" />
        </button>
      </div>

      {/* AVATAR IDENTITAS */}
      <div className="flex flex-col items-center text-center py-2 space-y-3">
        <div className="relative">
          <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 p-[3px] shadow-lg shadow-indigo-500/20">
            <div className={`w-full h-full rounded-full flex items-center justify-center font-black text-xl border-2 ${
              theme === 'dark' ? 'bg-slate-900 border-slate-900 text-white' : 'bg-white border-white text-indigo-600'
            }`}>
              Z
            </div>
          </div>
          <span className="absolute bottom-0 right-0 bg-emerald-500 border-2 border-slate-900 w-3.5 h-3.5 rounded-full" />
        </div>
        <div>
          <h3 className={`text-sm font-black tracking-tight ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>Zulfikar</h3>
          <p className="text-[10px] text-indigo-400 font-bold uppercase tracking-wider mt-0.5">Siswa Aktif</p>
        </div>
      </div>

      {/* RAPOR AKUMULASI (Fokus Progress Belajar) */}
      <div className={`p-4 rounded-2xl border ${theme === 'dark' ? 'bg-slate-800/20 border-slate-700/40' : 'bg-slate-50 border-slate-200'}`}>
        <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block mb-3">Rapor Akumulasi</span>
        <div className="grid grid-cols-3 gap-2 text-center">
          <div className="space-y-1">
            <span className={`text-sm font-black block ${theme === 'dark' ? 'text-white' : 'text-slate-800'}`}>{totalTugas}</span>
            <span className="text-[8px] text-slate-400 font-medium uppercase block">Total PR</span>
          </div>
          <div className="space-y-1 border-x border-slate-700/30">
            <span className="text-sm font-black text-emerald-500 block">{tugasSelesai}</span>
            <span className="text-[8px] text-slate-400 font-medium uppercase block">Diselamatkan</span>
          </div>
          <div className="space-y-1">
            <span className="text-sm font-black text-indigo-400 block">{jumlahMapel}</span>
            <span className="text-[8px] text-slate-400 font-medium uppercase block">Mata Pelajaran</span>
          </div>
        </div>
      </div>

      {/* LIST INFO AKADEMIK */}
      <div className="space-y-2">
        {[
          { label: "Informasi Akademik", sub: "Kelas, Jurusan, Nomor Induk", icon: "🎓" },
          { label: "Notifikasi Pengingat", sub: "Atur alarm H-1 atau jam push notif", icon: "🔔" },
        ].map((item, idx) => (
          <div 
            key={idx} 
            className={`p-3.5 rounded-xl border flex items-center justify-between cursor-pointer transition-all active:scale-[0.98] ${
              theme === 'dark' ? 'bg-slate-800/30 border-slate-700/40 hover:bg-slate-800/60' : 'bg-slate-50 border-slate-200 hover:bg-slate-100/50'
            }`}
          >
            <div className="flex items-center gap-3">
              <span className="text-sm">{item.icon}</span>
              <div className="text-left">
                <h4 className={`text-xs font-bold ${theme === 'dark' ? 'text-white' : 'text-slate-800'}`}>{item.label}</h4>
                <p className="text-[9px] text-slate-400 font-medium mt-0.5">{item.sub}</p>
              </div>
            </div>
            <span className="text-[10px] text-slate-400 font-black">➔</span>
          </div>
        ))}
      </div>

      {/* TOMBOL LOGOUT PALING BAWAH */}
      <div className="pt-4">
        <button 
          onClick={() => alert('Logout Berhasil!')} // Tinggal hubungkan ke fungsi logout kamu nanti
          className="w-full flex items-center justify-center gap-2 border border-rose-500/20 bg-rose-500/5 hover:bg-rose-500/10 text-rose-400 py-3.5 rounded-xl font-black text-xs uppercase tracking-wider transition-all active:scale-95"
        >
          <LogOut size={14} />
          Keluar Aplikasi (Logout)
        </button>
      </div>

      {/* BOX MODAL PENGATURAN TAMPILAN (INNER SCREEN POP-UP) */}
      {showSettings && (
        <div className={`absolute inset-0 z-50 rounded-2xl p-5 flex flex-col justify-between animate-fadeIn border ${
          theme === 'dark' ? 'bg-slate-900/95 border-slate-700/50 text-white backdrop-blur-md' : 'bg-white/95 border-slate-200 text-slate-800 backdrop-blur-md'
        }`}>
          <div>
            {/* Header Box Pengaturan */}
            <div className="flex justify-between items-center border-b border-slate-700/20 pb-3 mb-5">
              <div>
                <span className="text-[8px] font-black text-indigo-400 uppercase tracking-widest block">Sistem</span>
                <h3 className="text-sm font-black">Pengaturan Tampilan</h3>
              </div>
              
              {/* Tombol X untuk Kembali ke Profile */}
              <button 
                onClick={() => setShowSettings(false)}
                className={`p-1.5 border rounded-full transition-all active:scale-90 ${
                  theme === 'dark' ? 'bg-slate-800 text-slate-400 border-slate-700' : 'bg-slate-50 text-slate-500 border-slate-200'
                }`}
              >
                <X size={14} />
              </button>
            </div>

            {/* Menu Ganti Tema di dalam Box */}
            <div className="space-y-3">
              <p className="text-[10px] text-slate-400 font-medium leading-relaxed">Pilih mode tampilan aplikasi yang paling nyaman untuk mata kamu saat mencatat PR:</p>
              
              <div 
                onClick={toggleTheme}
                className={`p-4 rounded-xl border flex items-center justify-between cursor-pointer transition-all active:scale-98 ${
                  theme === 'dark' ? 'bg-slate-800/50 border-indigo-500/40 shadow-md shadow-indigo-500/5' : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${theme === 'dark' ? 'bg-amber-500/10 text-amber-400' : 'bg-indigo-500/10 text-indigo-600'}`}>
                    {theme === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
                  </div>
                  <div className="text-left">
                    <h4 className="text-xs font-bold">Mode Tema Aplikasi</h4>
                    <p className="text-[9px] text-slate-400 mt-0.5">Sekarang: <span className="font-bold uppercase text-indigo-400">{theme === 'dark' ? 'Gelap 🌙' : 'Terang ☀️'}</span></p>
                  </div>
                </div>
                
                {/* Switch Toggle Animasi */}
                <div className={`w-8 h-4 rounded-full transition-colors relative ${theme === 'dark' ? 'bg-indigo-600' : 'bg-slate-300'}`}>
                  <div className={`w-3 h-3 rounded-full bg-white absolute top-0.5 transition-all duration-300 ${theme === 'dark' ? 'right-0.5' : 'left-0.5'}`} />
                </div>
              </div>
            </div>
          </div>

          {/* Footer Box Pengaturan */}
          <div className="text-center">
            <span className="text-[8px] font-bold text-slate-500 tracking-widest uppercase">Version 1.0.0 • PR Reminder</span>
          </div>
        </div>
      )}

    </div>
  )
}

export default Profile