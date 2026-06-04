import { useState, useEffect } from 'react'
import BottomNav from '../components/layout/BottomNav'
import TugasCard from '../components/tugas/TugasCard'
import FormTugas from '../components/tugas/FormTugas'

// IMPORT INSTANCE SUPABASE (Pastikan path file lib kamu sudah sesuai)
import { supabase } from '../lib/supabase'

// IMPORT HALAMAN BARU YANG SUDAH DIPISAH
import Progress from './Progress'
import Profile from './Profile'

import {
  Plus,
  BookOpen,
  X,
  Sparkles,
  Folder,
  AlertTriangle,
  ArrowLeft,
  CheckCircle,
  Calendar,
  FileText,
  Sun,
  Moon
} from 'lucide-react'

function Dashboard() {
  const [openMenu, setOpenMenu] = useState(false)
  const [openTugas, setOpenTugas] = useState(false)
  const [openMapel, setOpenMapel] = useState(false)
  const [currentPage, setCurrentPage] = useState('dashboard')
  const [activeFolder, setActiveFolder] = useState(null)
  const [filterTab, setFilterTab] = useState('semua')
  const [time, setTime] = useState(new Date())
  const [selectedTugas, setSelectedTugas] = useState(null)
  
  // STATUS LOADING BARU UNTUK PROSES INSERT DATA TO SUPABASE
  const [isSubmitting, setIsSubmitting] = useState(false)

  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('app-theme')
    return savedTheme || 'dark'
  })

  useEffect(() => {
    localStorage.setItem('app-theme', theme)
  }, [theme])

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark')
  }

  const [tugasList, setTugasList] = useState([
    { id: 1, judul: "PR Matematika (Logaritma)", mapel: "Matematika", deskripsi: "Buku paket halaman 32 nomor 1 sampai 5. Gambar grafiknya di buku berpetak.", tglBuat: "13 Mei 2026", deadline: "22 Mei 2026", hMinus: 1, status: "Belum" },
    { id: 2, judul: "Kuis Aljabar Linear", mapel: "Matematika", deskripsi: "Materi matriks dan transformasi geometri. Sifatnya close book.", tglBuat: "11 Mei 2026", deadline: "25 Mei 2026", hMinus: 4, status: "Selesai" },
    { id: 3, judul: "Dialog Percakapan", mapel: "Bahasa Inggris", deskripsi: "Bikin teks percakapan tema liburan berdua bareng temen sebangku, maju hafalan minggu depan.", tglBuat: "10 Mei 2026", deadline: "23 Mei 2026", hMinus: 2, status: "Belum" },
    { id: 4, judul: "Laporan Praktikum Fisika", mapel: "Fisika", deskripsi: "Ketik rapi laporan hasil uji coba lensa cembung kemarin, print jilid mika biru.", tglBuat: "09 Mei 2026", deadline: "25 Mei 2026", hMinus: 4, status: "Selesai" },
    { id: 5, judul: "Rangkuman Bab 3 Sejarah", mapel: "Sejarah", deskripsi: "Tulis tangan minimal 3 halaman folio tentang dampak Perang Dunia ke-2 di Asia Tenggara.", tglBuat: "01 Mei 2026", deadline: "12 Mei 2026", hMinus: 0, status: "Gagal" }
  ])

  const [mapelList, setMapelList] = useState([
    { nama: "Matematika", warna: "from-blue-500 to-indigo-600" },
    { nama: "Bahasa Inggris", warna: "from-purple-500 to-pink-500" },
    { nama: "Fisika", warna: "from-cyan-500 to-blue-500" },
    { nama: "Sejarah", warna: "from-amber-500 to-orange-500" }
  ])

  // FUNGSI UTAMA YANG DIUBAH MENJADI ASYNC TRY-CATCH-FINALLY SUPABASE
  const handleTambahTugas = async (tugasBaru) => {
    setIsSubmitting(true)

    try {
      // Mengirim data ke tabel 'tugas' di Supabase
      const { data, error } = await supabase
        .from('tugas')
        .insert([
          {
            judul: tugasBaru.judul,
            mapel: tugasBaru.mapel,
            deskripsi: tugasBaru.deskripsi,
            deadline: tugasBaru.deadline,
            status: "Belum",
            h_minus: tugasBaru.hMinus
          }
        ])
        .select()

      if (error) throw error

      // Jika data sukses masuk, update data di layar
      if (data && data.length > 0) {
        setTugasList([data[0], ...tugasList])
      }

      // Logika cek folder mapel otomatis
      const folderSudahAda = mapelList.some(m => m.nama.toLowerCase() === tugasBaru.mapel.toLowerCase())
      if (!folderSudahAda) {
        const warnaAcak = ["from-emerald-500 to-teal-600", "from-rose-500 to-red-600", "from-fuchsia-500 to-purple-600", "from-sky-400 to-blue-600"]
        const pilihWarna = warnaAcak[Math.floor(Math.random() * warnaAcak.length)]
        setMapelList([...mapelList, { nama: tugasBaru.mapel, warna: pilihWarna }])
      }

      setOpenTugas(false)
      alert('Tugas baru berhasil disimpan ke Supabase Cloud! 🚀')

    } catch (error) {
      console.error('Gagal menyimpan ke Supabase:', error.message)
      alert(`Gagal menyimpan tugas: ${error.message}`)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleTandaiSelesai = (idTugas) => {
    const listTerupdate = tugasList.map(tugas => {
      if (tugas.id === idTugas) {
        return { ...tugas, status: "Selesai", hMinus: 0 }
      }
      return tugas
    })
    setTugasList(listTerupdate)
    setSelectedTugas(null)
  }

  // LOGIK STATUS UNTUK DIGUNAKAN DI PROPS
  const totalTugas = tugasList.length
  const tugasSelesai = tugasList.filter(t => t.status === "Selesai").length
  const persentaseKelar = totalTugas > 0 ? Math.round((tugasSelesai / totalTugas) * 100) : 0

  const getJumlahTugas = (namaMapel, status) => {
    if (status) return tugasList.filter(t => t.mapel.toLowerCase() === namaMapel.toLowerCase() && t.status === status).length
    return tugasList.filter(t => t.mapel.toLowerCase() === namaMapel.toLowerCase()).length
  }

  const getAlertStyle = (hMinus) => {
    if (hMinus === 1) return theme === 'dark' ? "bg-red-500/10 border-red-500/30 text-red-400" : "bg-red-50 border-red-200 text-red-600"
    if (hMinus === 2) return theme === 'dark' ? "bg-amber-500/10 border-amber-500/30 text-amber-400" : "bg-amber-50 border-amber-200 text-amber-600"
    return "hidden"
  }

  return (
    <div className={`min-h-screen flex justify-center font-['Poppins',sans-serif] antialiased selection:bg-cyan-500/20 transition-colors duration-300 ${theme === 'dark' ? 'bg-slate-900 text-slate-100' : 'bg-slate-100 text-slate-800'}`}>
      
      <div className={`w-[390px] min-h-screen relative overflow-hidden transition-all duration-300 md:my-4 md:min-h-[844px] md:rounded-[40px] md:border-[10px] flex flex-col justify-between ${
        theme === 'dark' 
          ? 'bg-[#0b0f19] shadow-[0_30px_70px_-15px_rgba(0,0,0,0.8)] md:border-slate-800' 
          : 'bg-white shadow-[0_30px_60px_-15px_rgba(15,23,42,0.15)] md:border-slate-200'
      }`}>
        
        <div className="overflow-y-auto no-scrollbar flex-1 pb-44 pt-6 px-5">
          
          {/* ==================== SCREEN 1: DASHBOARD MAIN ==================== */}
          {currentPage === 'dashboard' && (
            <div className="space-y-6">
              {!activeFolder ? (
                <div className="space-y-6">
                  <div className={`p-5 border rounded-[32px] shadow-sm flex items-center justify-between transition-colors duration-300 relative overflow-hidden ${
                    theme === 'dark' ? 'bg-slate-800/40 border-slate-700/40' : 'bg-slate-50 border-slate-100'
                  }`}>
                    
                    <button 
                      onClick={toggleTheme}
                      className={`absolute top-4 right-4 p-2 rounded-full border transition-all duration-300 active:scale-95 ${
                        theme === 'dark' ? 'bg-slate-800 border-slate-700 text-amber-400 hover:bg-slate-700' : 'bg-white border-slate-200 text-indigo-600 hover:bg-slate-50 shadow-sm'
                      }`}
                    >
                      {theme === 'dark' ? <Sun size={14} className="fill-amber-400/20" /> : <Moon size={14} />}
                    </button>

                    <div className="space-y-2">
                      <div className={`flex items-center gap-1 px-2.5 py-0.5 rounded-full border w-max text-[9px] font-bold ${
                        theme === 'dark' ? 'bg-white/5 border-white/10 text-slate-300' : 'bg-slate-200/50 border-slate-300/30 text-slate-600'
                      }`}>
                        <Sparkles size={10} className="text-amber-500 fill-amber-500" />
                        <span>Dashboard Utama</span>
                      </div>
                      <div>
                        <h1 className={`text-base font-black ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>Selamat Pagi! 👋</h1>
                        <p className="text-[10px] text-slate-400">Siap beresin tugas hari ini?</p>
                      </div>
                      <div className={`flex items-center gap-2 border px-3 py-1.5 rounded-xl w-max shadow-inner ${
                        theme === 'dark' ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-100 border-slate-200'
                      }`}>
                        <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                        <span className={`text-xs font-mono font-bold tracking-wider ${theme === 'dark' ? 'text-emerald-400' : 'text-emerald-600'}`}>
                          {time.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                        </span>
                      </div>
                    </div>

                    <div className="relative flex flex-col items-center shrink-0 pr-4 mt-4">
                      <svg className="w-18 h-18 transform -rotate-90">
                        <circle cx="36" cy="36" r="28" stroke={theme === 'dark' ? '#334155' : '#e2e8f0'} strokeWidth="5.5" fill="transparent" />
                        <circle cx="36" cy="36" r="28" stroke="#10b981" strokeWidth="5.5" fill="transparent" strokeDasharray={`${2 * Math.PI * 28}`} strokeDashoffset={2 * Math.PI * 28 * (1 - persentaseKelar / 100)} className="transition-all duration-500" strokeLinecap="round" />
                      </svg>
                      <div className="absolute top-[32px] left-[36px] transform -translate-x-1/2 -translate-y-1/2 text-center">
                        <span className={`text-xs font-black ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>{persentaseKelar}%</span>
                      </div>
                      <span className="text-[8px] font-bold text-slate-400 mt-1.5 uppercase tracking-wider">Kelar</span>
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    {tugasList.filter(t => t.status === "Belum" && (t.hMinus === 1 || t.hMinus === 2)).map(tugas => (
                      <div key={tugas.id} className={`p-4 rounded-2xl border flex items-start gap-3 shadow-sm animate-pulse ${getAlertStyle(tugas.hMinus)}`}>
                        <AlertTriangle size={18} className="shrink-0 mt-0.5" />
                        <div className="flex-1">
                          <div className="flex justify-between items-center">
                            <span className="text-[9px] font-black uppercase tracking-wider bg-black/5 px-2 py-0.5 rounded-md">
                              {tugas.hMinus === 1 ? '🔥 Urgent H-1' : '⚠️ Warning H-2'}
                            </span>
                            <span className={`text-[10px] font-black ${theme === 'dark' ? 'text-white' : 'text-slate-800'}`}>{tugas.mapel}</span>
                          </div>
                          <h4 className={`text-xs font-bold mt-1 ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>{tugas.judul}</h4>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center gap-1.5 px-1">
                      <Folder size={14} className="text-indigo-500" />
                      <h2 className="text-xs font-black uppercase tracking-wider text-slate-400">Folder Mata Pelajaran</h2>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-3">
                      {mapelList.map((mapel, index) => (
                        <div 
                          key={index} 
                          onClick={() => { setActiveFolder(mapel.nama); setFilterTab('semua'); }}
                          className={`border p-4 rounded-2xl flex flex-col justify-between h-24 transition-all cursor-pointer transform active:scale-95 shadow-sm group ${
                            theme === 'dark' ? 'bg-slate-800/30 border-slate-700/40 hover:border-indigo-500/50' : 'bg-slate-50 border-slate-200/60 hover:bg-slate-100/50 hover:border-indigo-400'
                          }`}
                        >
                          <div className={`w-9 h-9 bg-gradient-to-br ${mapel.warna} rounded-xl flex items-center justify-center text-white shadow-md`}>
                            <Folder size={16} fill="currentColor" className="opacity-80" />
                          </div>
                          <div>
                            <h3 className={`text-xs font-bold tracking-tight ${theme === 'dark' ? 'text-white' : 'text-slate-800'}`}>{mapel.nama}</h3>
                            <span className="text-[9px] text-slate-400 font-bold">{getJumlahTugas(mapel.nama)} Agenda</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-5">
                  <div className={`flex items-center gap-3 border-b pb-4 ${theme === 'dark' ? 'border-slate-800' : 'border-slate-100'}`}>
                    <button onClick={() => setActiveFolder(null)} className={`p-2 border rounded-xl transition-all active:scale-90 ${
                      theme === 'dark' ? 'bg-slate-800 hover:bg-slate-700 border-slate-700 text-slate-300' : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-600'
                    }`}>
                      <ArrowLeft size={16} />
                    </button>
                    <div>
                      <span className="text-[9px] font-black text-indigo-500 uppercase tracking-widest block">Kategori Folder</span>
                      <h2 className={`text-base font-black ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>{activeFolder}</h2>
                    </div>
                  </div>

                  <div className={`flex p-1 rounded-xl border ${theme === 'dark' ? 'bg-slate-950/80 border-slate-800' : 'bg-slate-100 border-slate-200'}`}>
                    {['semua', 'belum', 'selesai', 'gagal'].map((tab) => (
                      <button
                        key={tab}
                        onClick={() => setFilterTab(tab)}
                        className={`text-[10px] font-extrabold capitalize px-3 py-2 rounded-lg transition-all shrink-0 ${
                          filterTab === tab ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-400 hover:text-slate-600'
                        }`}
                      >
                        {tab === 'belum' ? 'Belum Kelar' : tab === 'gagal' ? 'Terlewat' : tab}
                      </button>
                    ))}
                  </div>

                  <div className="space-y-6 pt-2">
                    {(filterTab === 'semua' || filterTab === 'belum') && (
                      <div className="space-y-2.5">
                        {getJumlahTugas(activeFolder, "Belum") > 0 && <div className="text-[10px] font-black text-amber-500 uppercase tracking-wider px-1">⚠️ Belum Kelar</div>}
                        {tugasList.filter(t => t.mapel.toLowerCase() === activeFolder.toLowerCase() && t.status === "Belum").map(t => (
                          <div key={t.id} onClick={() => setSelectedTugas(t)}>
                            <TugasCard data={t} theme={theme} />
                          </div>
                        ))}
                      </div>
                    )}

                    {(filterTab === 'semua' || filterTab === 'selesai') && (
                      <div className="space-y-2.5">
                        {getJumlahTugas(activeFolder, "Selesai") > 0 && <div className="text-[10px] font-black text-emerald-500 uppercase tracking-wider px-1">✅ Sudah Aman</div>}
                        {tugasList.filter(t => t.mapel.toLowerCase() === activeFolder.toLowerCase() && t.status === "Selesai").map(t => (
                          <div key={t.id} onClick={() => setSelectedTugas(t)}>
                            <TugasCard data={t} theme={theme} />
                          </div>
                        ))}
                      </div>
                    )}

                    {(filterTab === 'semua' || filterTab === 'gagal') && (
                      <div className="space-y-2.5">
                        {getJumlahTugas(activeFolder, "Gagal") > 0 && <div className="text-[10px] font-black text-red-500 uppercase tracking-wider px-1">🚨 Gak Dikerjakan</div>}
                        {tugasList.filter(t => t.mapel.toLowerCase() === activeFolder.toLowerCase() && t.status === "Gagal").map(t => (
                          <div key={t.id} onClick={() => setSelectedTugas(t)}>
                            <TugasCard data={t} theme={theme} />
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ==================== SCREEN 2: PROGRESS UTAMA ==================== */}
          {currentPage === 'progress' && (
            <Progress 
              theme={theme} 
              tugasList={tugasList} 
              totalTugas={totalTugas} 
              persentaseKelar={persentaseKelar} 
            />
          )}

          {/* ==================== SCREEN 3: SETTING PROFILE ==================== */}
          {currentPage === 'profile' && (
            <Profile 
              theme={theme} 
              toggleTheme={toggleTheme} 
              totalTugas={totalTugas} 
              tugasSelesai={tugasSelesai} 
              jumlahMapel={mapelList.length} 
            />
          )}
        </div>

        {/* FLOATING ACTION PANEL */}
        <div className="absolute bottom-0 w-full pointer-events-none z-[100] p-6">
          <div className="relative w-full h-full">
            {openMenu && (
              <>
                <div className="absolute fixed inset-0 bg-slate-950/40 backdrop-blur-sm pointer-events-auto transition-all duration-500 -top-[100vh] -left-6 -right-6" onClick={() => setOpenMenu(false)}/>
                <div className="absolute bottom-28 right-0 flex flex-col gap-3 pointer-events-auto">
                  <button onClick={() => { setOpenTugas(true); setOpenMenu(false); }} className={`flex items-center gap-3 border backdrop-blur-md px-4 py-3 rounded-2xl shadow-xl text-xs font-bold transition-all active:scale-95 ${
                    theme === 'dark' ? 'bg-slate-800/90 border-slate-700/60 text-slate-200' : 'bg-white/95 border-slate-200 text-slate-800'
                  }`}>
                    <div className="p-1.5 bg-blue-500 text-white rounded-xl"><Plus size={14} /></div>
                    Tambah Tugas
                  </button>
                  <button onClick={() => { setOpenMapel(true); setOpenMenu(false); }} className={`flex items-center gap-3 border backdrop-blur-md px-4 py-3 rounded-2xl shadow-xl text-xs font-bold transition-all active:scale-95 ${
                    theme === 'dark' ? 'bg-slate-800/90 border-slate-700/60 text-slate-200' : 'bg-white/95 border-slate-200 text-slate-800'
                  }`}>
                    <div className="p-1.5 bg-purple-500 text-white rounded-xl"><BookOpen size={14} /></div>
                    Tambah Mapel
                  </button>
                </div>
              </>
            )}

            <button onClick={() => setOpenMenu(!openMenu)} className={`absolute bottom-10 right-0 w-14 h-14 rounded-full flex items-center justify-center pointer-events-auto transform transition-all duration-300 active:scale-75 z-50 shadow-lg ${
              openMenu ? 'bg-slate-800 rotate-45 text-white' : 'bg-gradient-to-b from-blue-400 to-indigo-600 text-white hover:-translate-y-2 shadow-blue-500/20'
            }`}>
              <Plus size={26} />
            </button>
          </div>
        </div>

        {/* BOTTOM MODAL POPUP DETIL TUGAS */}
        {selectedTugas && (
          <div className={`absolute inset-x-0 bottom-0 top-16 border-t backdrop-blur-xl z-[130] rounded-t-[40px] p-6 flex flex-col justify-between animate-slideUp transition-all duration-300 ${
            theme === 'dark' ? 'bg-slate-900 border-slate-700/50 shadow-[0_-25px_60px_rgba(0,0,0,0.6)]' : 'bg-white border-slate-200 shadow-[0_-20px_50px_rgba(15,23,42,0.1)]'
          }`}>
            <div>
              <div className="w-12 h-1 bg-slate-300 dark:bg-slate-700 rounded-full mx-auto mb-5" />
              <div className="flex justify-between items-start mb-6">
                <div className="space-y-1">
                  <span className="text-[9px] font-black uppercase tracking-widest bg-indigo-500/10 border border-indigo-500/20 text-indigo-500 px-2.5 py-1 rounded-md">{selectedTugas.mapel}</span>
                  <h2 className={`text-base font-black mt-2 leading-tight tracking-tight ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>{selectedTugas.judul}</h2>
                </div>
                <button onClick={() => setSelectedTugas(null)} className={`p-2 border rounded-full transition-all active:scale-90 ${
                  theme === 'dark' ? 'bg-slate-800 text-slate-400 border-slate-700' : 'bg-slate-50 text-slate-500 border-slate-200'
                }`}>
                  <X size={16} />
                </button>
              </div>

              <div className={`space-y-4 border p-4 rounded-2xl shadow-inner ${theme === 'dark' ? 'bg-slate-950/40 border-slate-850' : 'bg-slate-50 border-slate-100'}`}>
                <div className="flex items-start gap-2.5">
                  <FileText size={16} className="text-cyan-500 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block">Isi Catatan Detail:</span>
                    <p className={`text-xs leading-relaxed font-medium ${theme === 'dark' ? 'text-slate-300' : 'text-slate-700'}`}>{selectedTugas.deskripsi || "Tidak ada deskripsi tambahan untuk tugas ini."}</p>
                  </div>
                </div>
                <div className={`border-t my-2 ${theme === 'dark' ? 'border-slate-800/60' : 'border-slate-200/60'}`} />
                <div className="flex items-center gap-2.5">
                  <Calendar size={16} className="text-amber-500 shrink-0" />
                  <div>
                    <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block">Batas Pengumpulan:</span>
                    <span className={`text-xs font-bold ${theme === 'dark' ? 'text-slate-200' : 'text-slate-800'}`}>{selectedTugas.deadline}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-3 pt-4">
              {selectedTugas.status === "Belum" ? (
                <button onClick={() => handleTandaiSelesai(selectedTugas.id)} className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 text-white py-4 rounded-2xl font-black text-xs shadow-md flex items-center justify-center gap-2 tracking-wider uppercase transition-all transform active:scale-95">
                  <CheckCircle size={16} /> Selesaikan Tugas (Done)
                </button>
              ) : (
                <div className="w-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 py-3.5 rounded-2xl font-bold text-xs text-center flex items-center justify-center gap-2">
                  <CheckCircle size={14} fill="currentColor" className="opacity-20" /> Tugas Ini Sudah Kamu Selesaikan!
                </div>
              )}
            </div>
          </div>
        )}

        {/* INPUT POPUP TAMBAH MAPEL */}
        {openMapel && (
          <div className={`absolute inset-x-0 bottom-0 top-1/2 border-t backdrop-blur-xl z-[120] rounded-t-[36px] p-6 shadow-xl transition-all duration-300 ${
            theme === 'dark' ? 'bg-slate-900 border-slate-700/60' : 'bg-white border-slate-200'
          }`}>
            <div className="w-12 h-1 bg-slate-300 dark:bg-slate-700 rounded-full mx-auto mb-5" />
            <div className="flex justify-between items-center mb-5">
              <div>
                <span className="text-[9px] font-black text-purple-500 tracking-widest uppercase">Kategori</span>
                <h1 className={`text-lg font-extrabold tracking-tight ${theme === 'dark' ? 'text-white' : 'text-lg text-slate-900'}`}>Tambah Mapel</h1>
              </div>
              <button onClick={() => setOpenMapel(false)} className={`p-2 border rounded-full ${
                theme === 'dark' ? 'bg-slate-800 text-slate-400 border-slate-700' : 'bg-slate-50 text-slate-500 border-slate-200'
              }`}><X size={16} /></button>
            </div>
            <div className="space-y-4">
              <input type="text" placeholder="Misal: Biologi, Sejarah" className={`w-full border p-3.5 rounded-2xl text-xs focus:outline-none focus:ring-2 focus:ring-purple-500/40 ${
                theme === 'dark' ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
              }`} />
              <button className="w-full bg-gradient-to-r from-purple-500 to-indigo-600 text-white py-4 rounded-2xl font-black text-xs uppercase">➕ Simpan Mata Pelajaran</button>
            </div>
          </div>
        )}

        {/* MODAL POPUP FORM TAMBAH TUGAS (Mengirim props isSubmitting & handleTambahTugas) */}
        {openTugas && (
          <FormTugas 
            onClose={() => setOpenTugas(false)} 
            onTambah={handleTambahTugas} 
            theme={theme}
            mapelList={mapelList}
            isSubmitting={isSubmitting}
          />
        )}

        <BottomNav currentPage={currentPage} setCurrentPage={setCurrentPage} theme={theme} />
      </div>
    </div>
  )
}

export default Dashboard