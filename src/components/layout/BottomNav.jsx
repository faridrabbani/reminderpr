import {
  House,
  ChartColumn,
  User
} from 'lucide-react'

function BottomNav({ currentPage, setCurrentPage }) {
  return (
    <div className="absolute bottom-0 left-0 w-full h-16 bg-white border-t flex justify-around items-center z-30">

      {/* BERANDA */}
      <button
        onClick={() => setCurrentPage('dashboard')}
        className={`flex flex-col items-center ${
          currentPage === 'dashboard'
            ? 'text-blue-500'
            : 'text-gray-500'
        }`}
      >
        <House size={20} />

        <span className="text-[11px]">
          Beranda
        </span>
      </button>

      {/* PROGRESS */}
      <button
        onClick={() => setCurrentPage('progress')}
        className={`flex flex-col items-center ${
          currentPage === 'progress'
            ? 'text-blue-500'
            : 'text-gray-500'
        }`}
      >
        <ChartColumn size={20} />

        <span className="text-[11px]">
          Progress
        </span>
      </button>

      {/* PROFILE */}
      <button
        onClick={() => setCurrentPage('profile')}
        className={`flex flex-col items-center ${
          currentPage === 'profile'
            ? 'text-blue-500'
            : 'text-gray-500'
        }`}
      >
        <User size={20} />

        <span className="text-[11px]">
          Profile
        </span>
      </button>

    </div>
  )
}

export default BottomNav