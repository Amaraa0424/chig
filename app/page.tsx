import TeacherTable from './components/TeacherTable';
import StudentDormitoryInfo from './components/StudentDormitoryInfo';
import { departments, studentDormitoryInfo } from './data';

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      {/* Толгой хэсэг */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 shadow-lg border-b">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="text-center">
            <h1 className="text-5xl font-bold text-white mb-6 drop-shadow-lg">
              Мэдээлэл, холбоо технологийн сургууль
            </h1>
            <p className="text-2xl text-blue-100 mb-3">
              ШУТИС-ийн багш нарын болон оюутны байрны мэдээлэл
            </p>
            <p className="text-xl text-blue-200">
              ШУТИС 2025-2026 он
            </p>
          </div>
        </div>
      </div>


      {/* Багш нарын хүснэгт */}
      <TeacherTable teachers={departments} />

      {/* Оюутны байрны мэдээлэл */}
      <div className="py-12">
        <StudentDormitoryInfo dormitoryInfo={studentDormitoryInfo} />
      </div>

    <div className='py-8 border border-t-2'>
      <div className='flex items-center justify-between text-gray-800 container mx-auto font-semibold px-40'>
        <span className=''>
          Ethical Hacking Club
        </span>
        <span>ШУТИС - Клубийн нэгдсэн зөвлөл</span>
      </div>
    </div>
    </main>
  );
}
