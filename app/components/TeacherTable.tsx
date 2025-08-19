'use client';

import { useState, useMemo } from 'react';
import { Teacher } from '../types';

interface TeacherTableProps {
  teachers: Teacher[];
}

const TeacherTable = ({ teachers }: TeacherTableProps) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState<string>('');
  const [sortField, setSortField] = useState<keyof Teacher>('id');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');

  // Тэнхимүүдийг авах
  const departments = useMemo(() => {
    const deps = new Set(teachers.map(teacher => teacher.department));
    return Array.from(deps).sort();
  }, [teachers]);

  const filteredAndSortedTeachers = useMemo(() => {
    const filtered = teachers.filter(teacher => {
      const matchesSearch = 
        teacher.programName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        teacher.teacher.toLowerCase().includes(searchTerm.toLowerCase()) ||
        teacher.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        teacher.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
        teacher.department.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesDepartment = selectedDepartment === '' || teacher.department === selectedDepartment;
      
      return matchesSearch && matchesDepartment;
    });

    filtered.sort((a, b) => {
      const aValue = a[sortField];
      const bValue = b[sortField];
      
      if (aValue < bValue) return sortDirection === 'asc' ? -1 : 1;
      if (aValue > bValue) return sortDirection === 'asc' ? 1 : -1;
      return 0;
    });

    return filtered;
  }, [teachers, searchTerm, selectedDepartment, sortField, sortDirection]);

  const handleSort = (field: keyof Teacher) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  const handleDepartmentChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedDepartment(e.target.value);
  };

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedDepartment('');
  };

  return (
    <div className="w-full max-w-7xl mx-auto p-6">
      {/* Хайлтын болон filter хэсэг */}
      <div className="mb-6 space-y-4">
        {/* Хайлтын талбар */}
        <div className="relative">
          <input
            type="text"
            placeholder="Хайх..."
            value={searchTerm}
            onChange={handleSearchChange}
            className="w-full px-4 py-3 pl-12 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white text-gray-900 placeholder-gray-500"
            aria-label="Багш, хичээл эсвэл тэнхимээр хайх"
          />
          <svg
            className="absolute left-4 top-3.5 h-5 w-5 text-gray-500"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>

        {/* Filter хэсэг */}
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
          <div className="flex-1">
            <label htmlFor="department-filter" className="block text-sm font-semibold text-gray-800 mb-2">
              Тэнхимээр шүүх
            </label>
            <select
              id="department-filter"
              value={selectedDepartment}
              onChange={handleDepartmentChange}
              className="w-full px-3 py-2 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white text-gray-900"
            >
              <option value="">Бүх тэнхим</option>
              {departments.map((dept) => (
                <option key={dept} value={dept}>
                  {dept}
                </option>
              ))}
            </select>
          </div>
          
          <button
            onClick={clearFilters}
            className="px-6 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors font-medium"
            aria-label="Бүх filter-ийг цэвэрлэх"
          >
            Цэвэрлэх
          </button>
        </div>

        {/* Олдсон тоо */}
        <div className="flex items-center justify-between bg-blue-50 p-4 rounded-lg border border-blue-200">
          <p className="text-sm font-medium text-blue-900">
            {filteredAndSortedTeachers.length} багш олдлоо
          </p>
          {(searchTerm || selectedDepartment) && (
            <p className="text-sm text-blue-700 font-medium">
              Filter идэвхтэй: {searchTerm && `"${searchTerm}"`} {selectedDepartment && `• ${selectedDepartment}`}
            </p>
          )}
        </div>
      </div>

      {/* Хүснэгт */}
      <div className="bg-white rounded-lg shadow-xl overflow-hidden border border-gray-200">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gradient-to-r from-blue-600 to-blue-700">
              <tr>
                <th className="px-4 py-4 text-left text-xs font-bold text-white uppercase tracking-wider cursor-pointer hover:bg-blue-800 transition-colors" onClick={() => handleSort('id')}>
                  <div className="flex items-center space-x-1">
                    <span>№</span>
                    {sortField === 'id' && (
                      <svg className={`w-4 h-4 ${sortDirection === 'asc' ? 'rotate-180' : ''}`} fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                      </svg>
                    )}
                  </div>
                </th>
                <th className="px-4 py-4 text-left text-xs font-bold text-white uppercase tracking-wider cursor-pointer hover:bg-blue-800 transition-colors" onClick={() => handleSort('department')}>
                  <div className="flex items-center space-x-1">
                    <span>Тэнхим</span>
                    {sortField === 'department' && (
                      <svg className={`w-4 h-4 ${sortDirection === 'asc' ? 'rotate-180' : ''}`} fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                      </svg>
                    )}
                  </div>
                </th>
                <th className="px-4 py-4 text-left text-xs font-bold text-white uppercase tracking-wider cursor-pointer hover:bg-blue-800 transition-colors" onClick={() => handleSort('programName')}>
                  <div className="flex items-center space-x-1">
                    <span>Хөтөлбөрийн нэр</span>
                    {sortField === 'programName' && (
                      <svg className={`w-4 h-4 ${sortDirection === 'asc' ? 'rotate-180' : ''}`} fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                      </svg>
                    )}
                  </div>
                </th>
                <th className="px-4 py-4 text-left text-xs font-bold text-white uppercase tracking-wider cursor-pointer hover:bg-blue-800 transition-colors" onClick={() => handleSort('teacher')}>
                  <div className="flex items-center space-x-1">
                    <span>Зөвлөх багш</span>
                    {sortField === 'teacher' && (
                      <svg className={`w-4 h-4 ${sortDirection === 'asc' ? 'rotate-180' : ''}`} fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                      </svg>
                    )}
                  </div>
                </th>
                <th className="px-4 py-4 text-left text-xs font-bold text-white uppercase tracking-wider cursor-pointer hover:bg-blue-800 transition-colors" onClick={() => handleSort('title')}>
                  <div className="flex items-center space-x-1">
                    <span>Албан тушаал</span>
                    {sortField === 'title' && (
                      <svg className={`w-4 h-4 ${sortDirection === 'asc' ? 'rotate-180' : ''}`} fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                      </svg>
                    )}
                  </div>
                </th>
                <th className="px-4 py-4 text-left text-xs font-bold text-white uppercase tracking-wider cursor-pointer hover:bg-blue-800 transition-colors" onClick={() => handleSort('code')}>
                  <div className="flex items-center space-x-1">
                    <span>Багш код</span>
                    {sortField === 'code' && (
                      <svg className={`w-4 h-4 ${sortDirection === 'asc' ? 'rotate-180' : ''}`} fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                      </svg>
                    )}
                  </div>
                </th>
                <th className="px-4 py-4 text-left text-xs font-bold text-white uppercase tracking-wider">Утас</th>
                <th className="px-4 py-4 text-left text-xs font-bold text-white uppercase tracking-wider">И-мэйл</th>
                <th className="px-4 py-4 text-left text-xs font-bold text-white uppercase tracking-wider">Өрөө</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredAndSortedTeachers.map((teacher, index) => (
                <tr key={teacher.id} className={`hover:bg-blue-50 transition-colors ${index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}`}>
                  <td className="px-4 py-4 whitespace-nowrap">
                    <div className="text-sm font-bold text-gray-900 bg-gray-100 px-2 py-1 rounded-full w-8 h-8 flex items-center justify-center">
                      {teacher.id}
                    </div>
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap">
                    <div className="text-sm font-semibold text-gray-800 max-w-xs truncate" title={teacher.department}>
                      {teacher.department}
                    </div>
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900 max-w-xs truncate" title={teacher.programName}>
                      {teacher.programName}
                    </div>
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap">
                    <div className="text-sm font-semibold text-blue-700">{teacher.teacher}</div>
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap">
                    <span className="inline-flex px-3 py-1 text-xs font-bold rounded-full bg-green-100 text-green-800 border border-green-300">
                      {teacher.title}
                    </span>
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap">
                    <div className="text-sm font-mono font-bold text-purple-700 bg-purple-50 px-2 py-1 rounded border border-purple-200">
                      {teacher.code}
                    </div>
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap">
                    <a
                      href={`tel:${teacher.phone}`}
                      className="text-sm font-semibold text-green-700 hover:text-green-900 hover:underline bg-green-50 px-2 py-1 rounded border border-green-200 hover:bg-green-100 transition-colors"
                      aria-label={`${teacher.teacher} багшид дуудах`}
                    >
                      {teacher.phone}
                    </a>
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap">
                    <a
                      href={`mailto:${teacher.email}`}
                      className="text-sm font-semibold text-blue-700 hover:text-blue-900 hover:underline bg-blue-50 px-2 py-1 rounded border border-blue-200 hover:bg-blue-100 transition-colors"
                      aria-label={`${teacher.teacher} багшид имэйл илгээх`}
                    >
                      {teacher.email}
                    </a>
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-700 max-w-xs truncate bg-gray-100 px-2 py-1 rounded border border-gray-200" title={teacher.room}>
                      {teacher.room}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default TeacherTable;
